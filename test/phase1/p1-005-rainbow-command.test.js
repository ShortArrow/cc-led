/**
 * @fileoverview P1-005: Rainbow Command Test
 * 
 * Verifies that --rainbow default generates correct RAINBOW,50 serial command
 */

import { it, expect, beforeEach, vi } from 'vitest';
import { executeCommand } from '../../src/controller.js';

// Mock SerialPort directly
const mockWrite = vi.fn((data, callback) => {
  if (callback) callback();
});

const mockSerialPortInstance = {
  write: mockWrite,
  close: vi.fn((callback) => { if (callback) callback(); }),
  on: vi.fn((event, handler) => {
    if (event === 'data') {
      setImmediate(() => handler(Buffer.from('ACCEPTED,TEST')));
    }
  }),
  off: vi.fn(),
  isOpen: true
};

vi.mock('serialport', () => ({
  SerialPort: vi.fn(function (config, callback) {
    if (callback) setImmediate(() => callback(null));
    return mockSerialPortInstance;
  })
}));

vi.mock('../../src/utils/config.js', () => ({
  getSerialPort: vi.fn(() => 'COM3')
}));

beforeEach(() => {
  vi.clearAllMocks();
});

it('P1-005: --rainbow default should generate RAINBOW,50 command', async () => {
  await executeCommand({ port: 'COM3', rainbow: true });
  
  expect(mockWrite).toHaveBeenCalledWith('RAINBOW,50\n', expect.any(Function));
});