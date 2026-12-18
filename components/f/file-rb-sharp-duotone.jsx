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
		"content": `<style>.c7t206bnw {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M5.75 23L5.75 15.25L8.22 15.25C9.3411 15.25 10.25 16.1589 10.25 17.28C10.25 18.4011 9.3411 19.31 8.22 19.31L5.75 19.31M8.225 19.31L10.3873 22.4494M13.75 18.75L16.1 18.75C17.0665 18.75 17.85 17.9665 17.85 17C17.85 16.0335 17.0665 15.25 16.1 15.25L13.75 15.25L13.75 22.25L16.5 22.25C17.4665 22.25 18.25 21.4665 18.25 20.5C18.25 19.5335 17.4665 18.75 16.5 18.75L16.1 18.75");
}

.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="c7t206bnw"/></g>`,
		"fallback": "keyline-icons:file-rb-sharp-duotone",
	});
}

export default Component;
