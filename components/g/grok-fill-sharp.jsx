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
		"content": `<style>.kr_f7rlfa {
  fill: currentColor;
  d: path("m16.579 8.835l-6.135 6.135a.999.999 0 1 1-1.414-1.414L20.287 2.299l.006-.006a.999.999 0 1 1 1.414 1.414l-.007.007q-1.664 1.665-2.465 2.814c-.274.391-.542.811-.689 1.269c-.03.092-.105.359-.051.453a7.4 7.4 0 0 1 .998 3.422a7.4 7.4 0 0 1-.695 3.498a7.485 7.485 0 0 1-9.054 3.983a1 1 0 0 1 .602-1.908a5.499 5.499 0 0 0 6.417-7.995a2 2 0 0 1-.184-.415m-2.925-2.08a5.5 5.5 0 0 0-5.002.881a5.49 5.49 0 0 0-1.415 7.114c.37.642.342 1.375.122 2.063c-.208.65-.565 1.247-.953 1.804q-.905 1.296-2.699 3.09a.999.999 0 1 1-1.414-1.414q1.669-1.67 2.472-2.821c.274-.392.542-.811.689-1.269c.03-.092.105-.359.051-.453a7.48 7.48 0 0 1 1.929-9.7a7.5 7.5 0 0 1 6.822-1.203a1.001 1.001 0 0 1-.602 1.908");
}
</style><path class="kr_f7rlfa"/>`,
		"fallback": "coolicons:grok-fill-sharp",
	});
}

export default Component;
