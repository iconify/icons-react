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
		"content": `<style>.bjaa2zbbx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 14.5L7 19C7 21.2092 8.7908 23 11 23L18 23C20.2092 23 22 21.2092 22 19L22 13C22 12.7348 21.8946 12.4804 21.7071 12.2929L15.7071 6.2929C15.5196 6.1054 15.2652 6 15 6L11 6C8.7908 6 7 7.7908 7 10Z");
  stroke: none;
}

.cvvgbeb_u {
  stroke-opacity: 0.4;
  d: path("M15.2361 3C14.6669 2.3637 13.8537 2 13 2H6C4.3431 2 3 3.3431 3 5V14C3 14.8537 3.3637 15.6669 4 16.2361");
}

.hk2m09hnj {
  d: path("M21 13L15 7M15 7L15 10C15 11.6569 16.3431 13 18 13L21 13");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="cvvgbeb_u"/><path class="bjaa2zbbx"/><path class="hk2m09hnj"/></g>`,
		"fallback": "keyline-icons:files-duotone",
	});
}

export default Component;
