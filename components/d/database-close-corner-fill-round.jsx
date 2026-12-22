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
		"content": `<style>.i_6chhbbd {
  fill: currentColor;
  d: path("M4 8.851V11c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.392.294 2.928.291 4.318-.013a1 1 0 0 1 .428 1.954a12.7 12.7 0 0 1-5.159.016c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 17.794 7.743 18 9 18a10 10 0 0 0 2.501-.301a1 1 0 1 1 .5 1.936c-.981.248-1.989.371-3.001.365c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v6a1 1 0 0 1-2 0V8.851c-2.712 1.537-7.288 1.537-10 0m12.707 6.442L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="i_6chhbbd"/>`,
		"fallback": "coolicons:database-close-corner-fill-round",
	});
}

export default Component;
