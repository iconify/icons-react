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

.e4u3kbb7c {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.0519 16.5568L9.9465 16.3741C9.4375 15.4917 8.3992 15.0614 7.4152 15.325C6.4312 15.5886 5.7472 16.4805 5.7475 17.4991L5.7475 19.9991C5.7472 21.0178 6.4312 21.9096 7.4152 22.1733C8.3992 22.4369 9.4375 22.0065 9.9465 21.1241L10.0519 20.9415M18.3093 16.6818L18.2475 16.5321C17.9105 15.7161 17.0095 15.2491 15.9975 15.2491C14.7595 15.2491 13.7475 16.0661 13.7475 17.1161C13.7475 19.5661 18.2475 17.9321 18.2475 20.3821C18.2475 21.4321 17.2355 22.2491 15.9975 22.2491C14.9855 22.2491 14.0855 21.7821 13.7475 20.9661L13.6854 20.8162");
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
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="e4u3kbb7c"/></g>`,
		"fallback": "keyline-icons:file-cs-sharp-duotone",
	});
}

export default Component;
