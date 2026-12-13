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
		"content": `<style>.flz8mqbuo {
  fill: currentColor;
  d: path("M19.5492 15.3739L20.4196 17.5804L22.6261 18.4508C22.8518 18.5397 23 18.7576 23 19C23 19.2424 22.8518 19.4603 22.6261 19.5492L20.4196 20.4196L19.5492 22.6261C19.4603 22.8518 19.2424 23 19 23C18.7576 23 18.5397 22.8518 18.4508 22.6261L17.5804 20.4196L15.3739 19.5492C15.1482 19.4603 15 19.2424 15 19C15 18.7576 15.1482 18.5397 15.3739 18.4508L17.5804 17.5804L18.4508 15.3739C18.5397 15.1482 18.7576 15 19 15C19.2424 15 19.4603 15.1482 19.5492 15.3739Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.l9wm50sqb {
  d: path("M8 18L2 18L2 2L22 2L22 13M2 5L11.2929 9C11.7154 9.2817 12.2846 9.2817 12.7071 9L22 5");
}

.mb255fbbe {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 5L2 2L22 2L22 5L12.7071 9C12.2846 9.2817 11.7154 9.2817 11.2929 9Z");
  stroke: none;
}

.vura0hvqc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10.8433 12.2337L11.3873 13.6127L12.7663 14.1567C12.9074 14.2123 13 14.3485 13 14.5C13 14.6515 12.9074 14.7877 12.7663 14.8433L11.3873 15.3873L10.8433 16.7663C10.7877 16.9074 10.6515 17 10.5 17C10.3485 17 10.2123 16.9074 10.1567 16.7663L9.6127 15.3873L8.2337 14.8433C8.0926 14.7877 8 14.6515 8 14.5C8 14.3485 8.0926 14.2123 8.2337 14.1567L9.6127 13.6127L10.1567 12.2337C10.2123 12.0926 10.3485 12 10.5 12C10.6515 12 10.7877 12.0926 10.8433 12.2337Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="mb255fbbe"/><path class="l9wm50sqb"/><path class="flz8mqbuo"/><path class="vura0hvqc"/></g>`,
		"fallback": "keyline-icons:mail-sparkles-sharp-two-tone",
	});
}

export default Component;
