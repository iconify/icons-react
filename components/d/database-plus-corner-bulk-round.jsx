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

.fd5xl5k1r {
  d: path("M2 6a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 7.794 7.743 8 9 8s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 7.302 2 6.676 2 6m0 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 12.794 7.743 13 9 13s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 12.302 2 11.676 2 11m17 6h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}

.w2kp4jp5q {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v6.347a1 1 0 0 1-.251.663a2.96 2.96 0 0 0-.677 1.313a1 1 0 0 1-.749.749a3 3 0 0 0-2.275 2.364c-.075.388-.071.788.01 1.176a1 1 0 0 1-.776 1.182l-.024.005c-2.214.403-4.914.233-6.948-.783c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16Z");
}
</style><g class="cuyn6tgcc"><path class="w2kp4jp5q"/><path class="fd5xl5k1r"/></g>`,
		"fallback": "coolicons:database-plus-corner-bulk-round",
	});
}

export default Component;
