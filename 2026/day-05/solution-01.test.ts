import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { press } from './solution-01.ts';

describe('press', () => {
  describe('[A]', () => {
    it('replaces a displayed 0 with A', () => {
      assert.equal(press('[3]', 0), 3);
    });

    it('appends A to the displayed value', () => {
      assert.equal(press('[3]', 3), 33);
    });
  });

  describe('[*A]', () => {
    it('leaves a displayed 0 as 0', () => {
      assert.equal(press('[*11]', 0), 0);
    });

    it('multiplies the displayed value by A', () => {
      assert.equal(press('[*11]', 123), 1353);
    });
  });

  describe('[/A]', () => {
    it('divides the displayed value by A, rounded down', () => {
      assert.equal(press('[/7]', 118), 16);
    });

    it('divides again on a second press', () => {
      assert.equal(press('[/7]', 16), 2);
    });
  });

  describe('[A->B]', () => {
    it('replaces all instances of A with B', () => {
      assert.equal(press('[1->8]', 101), 808);
    });

    it('replaces 0 with B', () => {
      assert.equal(press('[0->8]', 0), 8);
    });
  });

  describe('[oct]', () => {
    it('replaces the value with the digits of its octal representation', () => {
      assert.equal(press('[oct]', 123), 173);
    });

    it('applies octal conversion again on a second press', () => {
      assert.equal(press('[oct]', 173), 255);
    });
  });

  describe('[bksp]', () => {
    it('removes the rightmost digit', () => {
      assert.equal(press('[bksp]', 26), 2);
    });

    it('becomes 0 when only one digit remains', () => {
      assert.equal(press('[bksp]', 2), 0);
    });

    it('stays at 0 when already 0', () => {
      assert.equal(press('[bksp]', 0), 0);
    });
  });
});
