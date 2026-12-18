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
		"content": `<style>.cqtvjc9vb {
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

.mwwq56rzf {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M8.75 15.2498L8 15.2499C7 15.2499 6.5 15.7499 6.5 16.4999L6.5 17.7499C6.5 18.2999 5.75 18.7499 4.75 18.7499C5.75 18.7499 6.5 19.1999 6.5 19.7499L6.5 20.9999C6.5 21.7499 7 22.2499 8 22.2499L8.75 22.25M15.25 15.2498L16 15.2499C17 15.2499 17.5 15.7499 17.5 16.4999L17.5 17.7499C17.5 18.2999 18.25 18.7499 19.25 18.7499C18.25 18.7499 17.5 19.1999 17.5 19.7499L17.5 20.9999C17.5 21.7499 17 22.2499 16 22.2499L15.25 22.25");
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="mwwq56rzf"/></g>`,
		"fallback": "keyline-icons:file-json-sharp-duotone",
	});
}

export default Component;
