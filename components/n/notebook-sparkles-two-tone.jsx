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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t2f0xziff {
  fill: currentColor;
  d: path("M5.5492 1.3739L6.1373 2.8648C6.3173 3.3213 6.6787 3.6827 7.1352 3.8627L8.6261 4.4508C8.8518 4.5397 9 4.7576 9 5C9 5.2424 8.8518 5.4603 8.6261 5.5492L7.1352 6.1373C6.6787 6.3173 6.3173 6.6787 6.1373 7.1352L5.5492 8.6261C5.4603 8.8518 5.2424 9 5 9C4.7576 9 4.5397 8.8518 4.4508 8.6261L3.8627 7.1352C3.6827 6.6787 3.3213 6.3173 2.8648 6.1373L1.3739 5.5492C1.1482 5.4603 1 5.2424 1 5C1 4.7576 1.1482 4.5397 1.3739 4.4508L2.8648 3.8627C3.3213 3.6827 3.6827 3.3213 3.8627 2.8648L4.4508 1.3739C4.5397 1.1482 4.7576 1 5 1C5.2424 1 5.4603 1.1482 5.5492 1.3739Z");
  stroke: none;
}

.t3wl_lb4i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M11.8433 6.2337L12.2108 7.1655C12.3233 7.4508 12.5492 7.6767 12.8345 7.7892L13.7663 8.1567C13.9074 8.2123 14 8.3485 14 8.5C14 8.6515 13.9074 8.7877 13.7663 8.8433L12.8345 9.2108C12.5492 9.3233 12.3233 9.5492 12.2108 9.8345L11.8433 10.7663C11.7877 10.9074 11.6515 11 11.5 11C11.3485 11 11.2123 10.9074 11.1567 10.7663L10.7892 9.8345C10.6767 9.5492 10.4508 9.3233 10.1655 9.2108L9.2337 8.8433C9.0926 8.7877 9 8.6515 9 8.5C9 8.3485 9.0926 8.2123 9.2337 8.1567L10.1655 7.7892C10.4508 7.6767 10.6767 7.4508 10.7892 7.1655L11.1567 6.2337C11.2123 6.0926 11.3485 6 11.5 6C11.6515 6 11.7877 6.0926 11.8433 6.2337Z");
  stroke: none;
}

.u1gq0gbkg {
  d: path("M12 2L19 2C20.6569 2 22 3.3431 22 5L22 19C22 20.6569 20.6569 22 19 22L9 22C7.3431 22 6 20.6569 6 19L6 12M4 12L8 12M4 17L8 17M18 6L18 18");
}
</style><g class="nrj6p8qat"><path class="u1gq0gbkg"/><path class="t2f0xziff"/><path class="t3wl_lb4i"/></g>`,
		"fallback": "keyline-icons:notebook-sparkles-two-tone",
	});
}

export default Component;
