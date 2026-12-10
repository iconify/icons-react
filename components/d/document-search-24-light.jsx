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
		"content": `<style>.q0v27xkro {
  fill: currentColor;
  d: path("M6.5 12a4.5 4.5 0 0 1 3.515 7.308l2.839 2.839a.5.5 0 1 1-.707.707l-2.84-2.84A4.5 4.5 0 1 1 6.5 12m0 1a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7m5.525-11a2.25 2.25 0 0 1 1.591.66l5.725 5.724c.422.422.659.994.659 1.59V20a2 2 0 0 1-2 2h-4.088a1.5 1.5 0 0 0-.352-.56l-.439-.44H18a1 1 0 0 0 1-1V10h-5a2 2 0 0 1-2-2V3H6a1 1 0 0 0-1 1v7.208q-.524.149-1 .393V4a2 2 0 0 1 2-2zM13 8a1 1 0 0 0 1 1h4.543L13 3.457z");
}
</style><path class="q0v27xkro"/>`,
		"fallback": "fluent:document-search-24-light",
	});
}

export default Component;
