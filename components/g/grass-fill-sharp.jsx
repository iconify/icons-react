import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.yqg926fgq {
  fill: currentColor;
  d: path("M3 21a1 1 0 0 1 0-2h1.977c-.123-2.623-.771-5.378-2.684-7.293a.999.999 0 1 1 1.414-1.414c2.309 2.31 3.136 5.529 3.272 8.707h2.013q-.072-4.697-.837-7.757c-.272-1.089-.638-2.161-1.153-3.16a9.6 9.6 0 0 0-1.709-2.376a.999.999 0 1 1 1.414-1.414c2.806 2.807 3.727 6.918 4.086 10.739c.123 1.319.181 2.644.2 3.968h2.008c.003-1.494.004-2.988.046-4.482c.044-1.514.124-3.034.338-4.534c.354-2.478 1.096-4.879 2.908-6.691a1 1 0 1 1 1.414 1.414c-.659.659-1.161 1.458-1.518 2.317c-.429 1.033-.666 2.139-.824 3.242c-.204 1.426-.277 2.871-.319 4.309c-.042 1.475-.042 2.95-.045 4.425h2.012c.053-1.978.26-3.967.771-5.883c.468-1.753 1.207-3.521 2.509-4.824a.999.999 0 1 1 1.414 1.414c-1.04 1.041-1.618 2.53-1.991 3.926c-.466 1.747-.652 3.563-.702 5.367H21a1 1 0 0 1 0 2Z");
}
</style><path class="yqg926fgq"/>`,
		"fallback": "coolicons:grass-fill-sharp",
	});
}

export default Component;
