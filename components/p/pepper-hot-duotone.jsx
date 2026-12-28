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
		"content": `<style>.fghiq5b5s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M17.5821 5.2024C15.0424 5.0249 12.7198 6.6821 12.0609 9.1412C11.7941 10.1369 11.5349 11.1112 11.1948 11.9982C10.8548 12.8853 10.4376 13.6802 9.866 14.3519C8.482 15.9782 6.3381 16.7456 4.2105 16.4121C3.7999 16.3477 3.3822 16.2388 2.9523 16.1029C2.3431 15.9103 1.6689 16.1303 1.2907 16.6457C0.9125 17.1609 0.9049 17.87 1.2712 18.3934C3.1515 21.0792 6.0862 23 9.4801 23C12.342 23 14.9575 21.8093 17.161 20.2092C18.9488 18.9112 20.5501 17.2885 21.6282 15.2713C22.4562 13.7218 22.9357 12.0019 22.9973 10.2349C23.0312 9.2658 22.7344 8.362 22.2277 7.6293C21.7209 6.8966 21.0164 6.3257 20.2161 5.9192C19.4159 5.5127 18.5155 5.2677 17.5821 5.2024Z");
  stroke: none;
}

.k76vdvl7d {
  d: path("M17.5124 6.2C17.1096 5.541 16.9964 4.7451 17.1994 4C17.5138 2.8465 18.5176 2 19.703 2");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tkx7f2b9o {
  fill: currentColor;
  d: path("M17.5821 5.2024C15.0424 5.0249 12.7198 6.6821 12.0609 9.1412C11.874 9.8385 11.6909 10.5252 11.4812 11.1788L11.873 11.6017C12.8161 12.6196 14.142 13.1991 15.5297 13.2C16.2638 13.2005 16.9133 13.0441 17.4926 12.9013C18.0718 12.7585 18.5838 12.629 19.0412 12.5977C19.7956 12.5459 20.5472 12.7293 21.1931 13.1229L22.2927 13.7929C22.7122 12.6566 22.9547 11.457 22.9973 10.2349C23.0312 9.2658 22.7344 8.362 22.2277 7.6293C21.7209 6.8966 21.0164 6.3257 20.2161 5.9192C19.4159 5.5127 18.5155 5.2677 17.5821 5.2024Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="fghiq5b5s"/><path class="tkx7f2b9o"/><path class="k76vdvl7d"/></g>`,
		"fallback": "keyline-icons:pepper-hot-duotone",
	});
}

export default Component;
