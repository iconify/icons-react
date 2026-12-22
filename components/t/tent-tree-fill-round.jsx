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
		"content": `<style>.tm8xo-_3c {
  fill: currentColor;
  d: path("m21.09 8.56l.617 4.319A2.736 2.736 0 0 1 19 16v4h2a1.002 1.002 0 0 1 .866 1.5c-.179.309-.509.5-.866.5H3a1 1 0 0 1-1-.986V21c0-.155.036-.308.106-.447L6.882 11L5.106 7.447a1 1 0 1 1 1.789-.894L8 8.764l1.106-2.211a1 1 0 1 1 1.789.894L9.118 11l4.5 9H17v-4a2.735 2.735 0 0 1-2.707-3.121l.617-4.319a1.566 1.566 0 0 1-.253-1.932L16.114 4.2a2.2 2.2 0 0 1 3.772 0l1.457 2.428a1.566 1.566 0 0 1-.253 1.932");
}
</style><path class="tm8xo-_3c"/>`,
		"fallback": "coolicons:tent-tree-fill-round",
	});
}

export default Component;
