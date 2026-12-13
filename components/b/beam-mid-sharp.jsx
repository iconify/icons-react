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
		"content": `<style>.k0hgc59na {
  fill: currentColor;
  d: path("M20 12q0 1.844-.293 3.388t-.813 2.8L4 15.21V8.77l14.894-2.979q.514 1.247.81 2.797T20 12");
}
</style><path class="k0hgc59na"/>`,
		"fallback": "material-symbols-light:beam-mid-sharp",
	});
}

export default Component;
