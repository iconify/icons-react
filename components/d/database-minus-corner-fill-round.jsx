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
		"content": `<style>.b43y-fbxx {
  fill: currentColor;
  d: path("M16 6v5.226a1 1 0 0 1-.066.357c-.106.458-.34.874-.642 1.231c-.435.514-1.003.902-1.602 1.202c-1.422.711-3.112.984-4.69.984a12.3 12.3 0 0 1-2.542-.257c-.855-.181-1.696-.46-2.458-.892V16c0 .197.112.376.235.522c.26.307.613.527.969.705a7 7 0 0 0 1.667.559c1.36.287 2.847.289 4.208.01a1.001 1.001 0 0 1 .402 1.96c-.817.165-1.648.247-2.481.244c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16V6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6M4 11c0 .536.798 1.024 1.204 1.227c2.068 1.033 5.524 1.033 7.592 0c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522V8.851c-2.712 1.537-7.288 1.537-10 0Zm11 5h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="b43y-fbxx"/>`,
		"fallback": "coolicons:database-minus-corner-fill-round",
	});
}

export default Component;
