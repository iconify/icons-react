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
		"content": `<style>.yky8tib9j {
  fill: currentColor;
  d: path("M14.712 18.373a3.57 3.57 0 0 1-5.424 0l-3.084-3.599A5 5 0 0 1 5.224 13H5a3.01 3.01 0 0 1-3-3V9a3.01 3.01 0 0 1 3-3h.367a3.04 3.04 0 0 1 1.684-1.405l4-1.333a3 3 0 0 1 1.898 0l4 1.333A3.04 3.04 0 0 1 18.633 6H19a3.01 3.01 0 0 1 3 3v1a3.01 3.01 0 0 1-3 3h-.224a5 5 0 0 1-.98 1.774ZM4 9v1c0 .548.452.994 1 1V8a1.01 1.01 0 0 0-1 1m5-1a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2Zm11 2V9a1.01 1.01 0 0 0-1-1v3a1.01 1.01 0 0 0 1-1m-10 2a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2Z");
}
</style><path class="yky8tib9j"/>`,
		"fallback": "coolicons:face-mask-fill-round",
	});
}

export default Component;
