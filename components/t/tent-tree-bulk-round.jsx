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

.nksqfmmza {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14.657 6.628L16.114 4.2a2.2 2.2 0 0 1 3.772 0l1.457 2.428a1.566 1.566 0 0 1-.253 1.932l.617 4.319A2.736 2.736 0 0 1 19 16h-2a2.735 2.735 0 0 1-2.707-3.121l.617-4.319a1.566 1.566 0 0 1-.253-1.932m-5.763 3.925l5 10A1 1 0 0 1 13 22H3a1 1 0 0 1-.894-1.447l5-10a.998.998 0 0 1 1.788 0");
}

.smmdgqxrc {
  d: path("m21.09 8.56l.617 4.319A2.736 2.736 0 0 1 19 16v4h2a1 1 0 0 1 0 2H3a1 1 0 0 1-1-.986V21c0-.155.036-.308.106-.447L6.882 11l-.319-.637l-.013-.027l-1.444-2.889a.999.999 0 1 1 1.788-.894L8 8.764l1.106-2.211a1 1 0 0 1 1.842.128l.001.002a1 1 0 0 1-.055.764L9.45 10.336l-.013.027l-.319.637l4.5 9H17v-4a2.735 2.735 0 0 1-2.707-3.121l.617-4.319a1.566 1.566 0 0 1-.253-1.932L16.114 4.2a2.2 2.2 0 0 1 3.772 0l1.457 2.428a1.566 1.566 0 0 1-.253 1.932m-2.08-.419a1 1 0 0 1 .359-.916l-1.198-1.996a.2.2 0 0 0-.342 0l-1.198 1.996a1 1 0 0 1 .359.916l-.717 5.021A.737.737 0 0 0 17 14h2a.735.735 0 0 0 .727-.838ZM11.382 20L8 13.236L4.618 20Z");
}
</style><g class="cuyn6tgcc"><path class="nksqfmmza"/><path class="smmdgqxrc"/></g>`,
		"fallback": "coolicons:tent-tree-bulk-round",
	});
}

export default Component;
