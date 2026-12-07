/**
 * Copyright 2021-present, Facebook, Inc. All rights reserved.
 *
 * This source code is licensed under the BSD-style license found in the
 * LICENSE file in the root directory of this source tree.
 */

"use strict";

module.exports = class Message {
  constructor(rawMessage) {
    this.id = rawMessage.id;
    this.timestamp = rawMessage.timestamp ?? null;
    this.textBody =
      rawMessage.type === 'text' && typeof rawMessage.text?.body === 'string'
        ? rawMessage.text.body
        : null;

    this.type =
      rawMessage.type === 'interactive'
        ? (rawMessage.interactive?.button_reply?.id ?? 'unknown')
        : 'unknown';

    this.senderPhoneNumber = rawMessage.from;
  }
};
