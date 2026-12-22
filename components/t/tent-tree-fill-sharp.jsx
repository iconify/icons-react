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
		"content": `<style>.h3osxab7z {
  fill: currentColor;
  d: path("m18.857 2.486l3 5a.996.996 0 0 1-.706 1.502l.839 5.871A1 1 0 0 1 21 16h-2v4h2a1.002 1.002 0 0 1 .866 1.5c-.179.309-.509.5-.866.5H3a1 1 0 0 1-1-.986V21c0-.155.036-.308.106-.447L6.882 11L5.106 7.447a1 1 0 1 1 1.789-.894L8 8.764l1.106-2.211a1 1 0 1 1 1.789.894L9.118 11l4.5 9H17v-4h-2a.998.998 0 0 1-.99-1.141l.839-5.871a.998.998 0 0 1-.706-1.502l3-5a.997.997 0 0 1 1.714 0");
}
</style><path class="h3osxab7z"/>`,
		"fallback": "coolicons:tent-tree-fill-sharp",
	});
}

export default Component;
