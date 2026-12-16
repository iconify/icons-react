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
		"content": `<style>.f1vctpb9q {
  d: path("M6.7008 3.5195C10.891 0.9012 16.3653 1.7356 19.5851 5.4834C22.805 9.2312 22.805 14.7688 19.5851 18.5166C16.3653 22.2644 10.891 23.0988 6.7008 20.4805M2.2 8L7 8M1 12L8 12M2.2 16L7 16M12 5L12 12L18 12");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ly5yntfsd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.1709 2.6715C7.9189 1.5792 9.9387 1 12 1C18.0751 1 23 5.9249 23 12C23 18.0751 18.0751 23 12 23C9.9387 23 7.9189 22.4208 6.1709 21.3285L7.2307 19.6324C4.5989 17.9879 3 15.1034 3 12C3 8.8966 4.5989 6.0121 7.2307 4.3676L6.1709 2.6715Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="ly5yntfsd"/><path class="f1vctpb9q"/></g>`,
		"fallback": "keyline-icons:clock-fast-sharp-two-tone",
	});
}

export default Component;
