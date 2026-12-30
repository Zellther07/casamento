/* =====================================================================
   Gerador de Pix estático ("BR Code" / EMV-QRCPS-MPM), 100% no navegador.
   Padrão do Banco Central: Manual de Padrões para Iniciação do Pix.
   ===================================================================== */
window.Pix = (function () {
  'use strict';

  // CRC-16/CCITT-FALSE (polinômio 0x1021, inicial 0xFFFF) — obrigatório no fim do payload
  function crc16(str) {
    let crc = 0xFFFF;
    for (let i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xFFFF;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }

  // Campo EMV: ID (2 dígitos) + tamanho (2 dígitos) + valor
  function campo(id, valor) {
    const v = String(valor);
    return id + String(v.length).padStart(2, '0') + v;
  }

  // Remove acentos e caracteres fora do permitido; limita o tamanho
  function texto(s, max) {
    return String(s || '')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^A-Za-z0-9 .,\-]/g, '')
      .replace(/\s+/g, ' ').trim()
      .slice(0, max);
  }

  // txid: só letras e números, até 25 caracteres ("***" quando vazio)
  function txid(s) {
    const t = String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]/g, '').slice(0, 25);
    return t || '***';
  }

  /**
   * Gera o payload "Pix copia e cola".
   * @param {Object} o
   * @param {string} o.chave      chave Pix (aleatória, e-mail, telefone +55..., CPF/CNPJ só números)
   * @param {string} o.nome       nome do recebedor (máx. 25)
   * @param {string} o.cidade     cidade do recebedor (máx. 15)
   * @param {number} [o.valor]    valor em reais (opcional — sem valor, o pagador digita)
   * @param {string} [o.txid]     identificador da transação (aparece no extrato)
   * @param {string} [o.descricao] descrição curta mostrada em alguns bancos
   */
  function gerar(o) {
    const chave = String(o.chave || '').trim();
    if (!chave) throw new Error('Chave Pix não configurada');

    // 26 – Merchant Account Information (GUI + chave + descrição) — máx. 99 caracteres
    let mai = campo('00', 'br.gov.bcb.pix') + campo('01', chave);
    if (o.descricao) {
      const sobra = 99 - mai.length - 4;
      let d = texto(o.descricao, 99);
      if (d.length > sobra) {                 // não cabe inteira: corta na última palavra que couber
        d = d.slice(0, sobra);
        const k = d.lastIndexOf(' ');
        if (k > 0) d = d.slice(0, k);
      }
      d = d.trim();
      if (sobra > 0 && d) mai += campo('02', d);
    }

    let payload =
      campo('00', '01') +            // Payload Format Indicator
      campo('26', mai) +             // Merchant Account Information
      campo('52', '0000') +          // Merchant Category Code
      campo('53', '986');            // Moeda: BRL
    if (o.valor && Number(o.valor) > 0) payload += campo('54', Number(o.valor).toFixed(2));
    payload +=
      campo('58', 'BR') +
      campo('59', texto(o.nome, 25) || 'RECEBEDOR') +
      campo('60', texto(o.cidade, 15) || 'BRASIL') +
      campo('62', campo('05', txid(o.txid))) +
      '6304';                        // CRC (ID 63, tamanho 04) — calculado sobre tudo até aqui
    return payload + crc16(payload);
  }

  return { gerar, crc16 };
})();
