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
		"content": `<style>.ckq2tibwf {
  stroke-opacity: 0.4;
  d: path("M4.3396 18.4279C2.8283 16.6269 2 14.351 2 12C2 6.4772 6.4772 2 12 2C17.5228 2 22 6.4772 22 12C22 14.351 21.1717 16.6269 19.6604 18.4279");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.ty8woxuna {
  fill: currentColor;
  d: path("M14.8284 21.8284C14.1057 22.5512 13.1043 23 12 23C9.7908 23 8 21.2092 8 19C8 18.1346 8.2807 17.2924 8.8 16.6L10.8571 13.8571C11.1271 13.4974 11.5503 13.2857 12 13.2857C12.4497 13.2857 12.8729 13.4974 13.1426 13.8567L15.2 16.6C15.7193 17.2924 16 18.1346 16 19C16 20.1043 15.5512 21.1057 14.8284 21.8284Z");
  stroke: none;
}

.yzdfi50px {
  d: path("M12.25 10.25L15.4258 7.0742");
}
</style><g class="nrj6p8qat"><path class="ckq2tibwf"/><path class="yzdfi50px"/><path class="ty8woxuna"/></g>`,
		"fallback": "keyline-icons:water-meter-duotone",
	});
}

export default Component;
