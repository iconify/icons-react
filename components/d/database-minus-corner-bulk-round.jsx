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
		"content": `<style>.bqapnoo8o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 6c0-.676.276-1.302.708-1.814c2.465-2.913 10.119-2.913 12.584 0C15.724 4.698 16 5.324 16 6v7a1 1 0 0 1-1 1a3 3 0 0 0-1.457.375a2.95 2.95 0 0 0-1.091 1.032a2.96 2.96 0 0 0-.453 1.433a2.96 2.96 0 0 0 .298 1.475a1 1 0 0 1-.691 1.414c-.857.182-1.73.272-2.606.271c-1.578 0-3.268-.273-4.69-.984c-.599-.3-1.167-.688-1.602-1.202C2.276 17.302 2 16.676 2 16Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.dgpee0b9k {
  d: path("M2 6a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 7.794 7.743 8 9 8s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 7.302 2 6.676 2 6m0 5a1 1 0 0 1 2 0c0 .197.112.376.235.522c.26.307.613.527.969.705C6.34 12.794 7.743 13 9 13s2.66-.206 3.796-.773c.356-.178.709-.398.969-.705c.123-.146.235-.325.235-.522a1 1 0 0 1 2 0c0 .676-.276 1.302-.708 1.814c-2.465 2.913-10.119 2.913-12.584 0C2.276 12.302 2 11.676 2 11m19 5a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="bqapnoo8o"/><path class="dgpee0b9k"/></g>`,
		"fallback": "coolicons:database-minus-corner-bulk-round",
	});
}

export default Component;
