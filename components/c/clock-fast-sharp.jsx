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
		"content": `<style>.fbff4rbjx {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M6.7008 3.5195C10.891 0.9012 16.3653 1.7356 19.5851 5.4834C22.805 9.2312 22.805 14.7688 19.5851 18.5166C16.3653 22.2644 10.891 23.0988 6.7008 20.4805M2.2 8L7 8M1 12L8 12M2.2 16L7 16M12 5L12 12L18 12");
}
</style><path class="fbff4rbjx"/>`,
		"fallback": "keyline-icons:clock-fast-sharp",
	});
}

export default Component;
