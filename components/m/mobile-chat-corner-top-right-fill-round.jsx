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
		"content": `<style>.yn-_e47_j {
  fill: currentColor;
  d: path("M10 5v4c0 1.872 1.258 3.73 3.172 4.064a1 1 0 0 1 .828.985V17a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h2c.22 0 .454-.003.665.071a1 1 0 0 1 .61 1.276A5 5 0 0 0 10 5m7 4c-.468 0-.98.395-1.293.707l-1 1c-.31.311-.752.456-1.186.382C12.572 10.928 12 9.898 12 9V5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3Z");
}
</style><path class="yn-_e47_j"/>`,
		"fallback": "coolicons:mobile-chat-corner-top-right-fill-round",
	});
}

export default Component;
