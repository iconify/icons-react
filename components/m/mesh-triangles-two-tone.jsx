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
		"content": `<style>.dcr4cub4v {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3.8966 9.4497L6.6259 3.1996C6.9439 2.4709 7.6636 2 8.4587 2L17.3997 2C18.2129 2 18.9449 2.4923 19.2518 3.2451L22.852 12.0788C23.1585 12.8305 22.9799 13.6926 22.4009 14.261L15.0992 21.4274C14.5662 21.9505 13.7861 22.1332 13.0763 21.9009L2.3784 18.401C1.2569 18.0342 0.6952 16.7812 1.1674 15.6998Z");
  stroke: none;
}

.kp49f1bgf {
  d: path("M7.5423 3.5998C7.7013 3.2355 8.0611 3 8.4587 3L17.3997 3C17.8063 3 18.1723 3.2461 18.3258 3.6226L21.926 12.4562C22.0792 12.832 21.99 13.2631 21.7004 13.5474L14.3987 20.7137C14.1322 20.9753 13.7421 21.0666 13.3873 20.9505L2.6893 17.4506C2.1286 17.2672 1.8477 16.6407 2.0838 16.1ZM12 11.5L7.9111 3.1633M12 11.5L17.9577 3.1701M12 11.5L21.9793 13.0361M12 11.5L13.9261 20.9737M12 11.5L2.0878 16.9093");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dcr4cub4v"/><path class="kp49f1bgf"/></g>`,
		"fallback": "keyline-icons:mesh-triangles-two-tone",
	});
}

export default Component;
