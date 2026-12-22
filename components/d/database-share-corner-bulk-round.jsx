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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.dzw1v8b3c {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v5.53a1 1 0 0 1-.501.866a3 3 0 0 0-1.491 2.895c.037.391.152.77.337 1.116a1 1 0 0 1-.177 1.175l-1.293 1.293a3 3 0 0 0-.32.378a1 1 0 0 1-.57.386c-.976.242-1.979.364-2.985.361c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16Z");
}

.w_e88gb8e {
  d: path("M2 6a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 7.794 7.743 8 9 8s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 7.302 2 6.676 2 6m0 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.583.689 1.785 1.084 2.636 1.264c.7.145 1.414.217 2.129.214a10 10 0 0 0 2.616-.332a1 1 0 0 1 1.229.699a1 1 0 0 1-.699 1.229A12 12 0 0 1 9 15c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 12.302 2 11.676 2 11m20 4v4a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L18.586 16H17a1 1 0 0 1 0-2h4a.997.997 0 0 1 1 1");
}
</style><g class="cuyn6tgcc"><path class="dzw1v8b3c"/><path class="w_e88gb8e"/></g>`,
		"fallback": "coolicons:database-share-corner-bulk-round",
	});
}

export default Component;
