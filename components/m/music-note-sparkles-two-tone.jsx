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
		"content": `<style>.flscm_2zn {
  fill: currentColor;
  d: path("M5.5492 2.3739L6.1373 3.8648C6.3173 4.3213 6.6787 4.6827 7.1352 4.8627L8.6261 5.4508C8.8518 5.5397 9 5.7576 9 6C9 6.2424 8.8518 6.4603 8.6261 6.5492L7.1352 7.1373C6.6787 7.3173 6.3173 7.6787 6.1373 8.1352L5.5492 9.6261C5.4603 9.8518 5.2424 10 5 10C4.7576 10 4.5397 9.8518 4.4508 9.6261L3.8627 8.1352C3.6827 7.6787 3.3213 7.3173 2.8648 7.1373L1.3739 6.5492C1.1482 6.4603 1 6.2424 1 6C1 5.7576 1.1482 5.5397 1.3739 5.4508L2.8648 4.8627C3.3213 4.6827 3.6827 4.3213 3.8627 3.8648L4.4508 2.3739C4.5397 2.1482 4.7576 2 5 2C5.2424 2 5.4603 2.1482 5.5492 2.3739Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ogcwt5bwu {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 18C10 19.6569 8.6569 21 7 21C5.3431 21 4 19.6569 4 18C4 16.3431 5.3431 15 7 15C8.6569 15 10 16.3431 10 18ZM22 16C22 17.6569 20.6569 19 19 19C17.3431 19 16 17.6569 16 16C16 14.3431 17.3431 13 19 13C20.6569 13 22 14.3431 22 16Z");
  stroke: none;
}

.rl82ruwmn {
  d: path("M10 18C10 19.6569 8.6569 21 7 21C5.3431 21 4 19.6569 4 18C4 16.3431 5.3431 15 7 15C8.6569 15 10 16.3431 10 18ZM22 16C22 17.6569 20.6569 19 19 19C17.3431 19 16 17.6569 16 16C16 14.3431 17.3431 13 19 13C20.6569 13 22 14.3431 22 16ZM10 18L10 14M12 4.6667L22 3L22 16");
}

.sd_c7jb1w {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13.8433 8.2337L14.2108 9.1655C14.3233 9.4508 14.5492 9.6767 14.8345 9.7892L15.7663 10.1567C15.9074 10.2123 16 10.3485 16 10.5C16 10.6515 15.9074 10.7877 15.7663 10.8433L14.8345 11.2108C14.5492 11.3233 14.3233 11.5492 14.2108 11.8345L13.8433 12.7663C13.7877 12.9074 13.6515 13 13.5 13C13.3485 13 13.2123 12.9074 13.1567 12.7663L12.7892 11.8345C12.6767 11.5492 12.4508 11.3233 12.1655 11.2108L11.2337 10.8433C11.0926 10.7877 11 10.6515 11 10.5C11 10.3485 11.0926 10.2123 11.2337 10.1567L12.1655 9.7892C12.4508 9.6767 12.6767 9.4508 12.7892 9.1655L13.1567 8.2337C13.2123 8.0926 13.3485 8 13.5 8C13.6515 8 13.7877 8.0926 13.8433 8.2337Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="ogcwt5bwu"/><path class="rl82ruwmn"/><path class="flscm_2zn"/><path class="sd_c7jb1w"/></g>`,
		"fallback": "keyline-icons:music-note-sparkles-two-tone",
	});
}

export default Component;
