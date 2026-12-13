import * as matchers from 'jest-extended';
import { expect } from 'vitest';

declare module 'vitest' {
	interface Assertion<R, T> extends Pick<
		CustomMatchers<R>,
		'toEqualIgnoringWhitespace' | 'toThrowWithMessage'
	> {}
}

expect.extend(matchers);
