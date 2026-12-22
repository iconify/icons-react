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
		"content": `<style>.q9ocewbsv {
  fill: currentColor;
  d: path("m21.09 8.56l.759 5.309A1.87 1.87 0 0 1 20 16h-1v4h2a1.002 1.002 0 0 1 .866 1.5c-.179.309-.509.5-.866.5H3a1 1 0 0 1-1-.986V21c0-.155.036-.308.106-.447L6.882 11L5.106 7.447a1 1 0 1 1 1.789-.894L8 8.764l1.106-2.211a1 1 0 1 1 1.789.894L9.118 11l4.5 9H17v-4h-1a1.87 1.87 0 0 1-1.849-2.131l.759-5.309a1.566 1.566 0 0 1-.253-1.932l1.971-3.285a1.6 1.6 0 0 1 2.744 0l1.971 3.285a1.566 1.566 0 0 1-.253 1.932");
}
</style><path class="q9ocewbsv"/>`,
		"fallback": "coolicons:tent-tree-fill",
	});
}

export default Component;
