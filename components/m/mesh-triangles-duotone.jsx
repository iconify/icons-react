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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x22g97bok {
  d: path("M12 11.5L8.9459 5.2732M12 11.5L16.5906 5.0815M12 11.5L19.6567 12.6786M12 11.5L13.4579 18.6708M12 11.5L4.1506 15.7836");
}
</style><g class="nrj6p8qat"><path class="dcr4cub4v"/><path class="x22g97bok"/></g>`,
		"fallback": "keyline-icons:mesh-triangles-duotone",
	});
}

export default Component;
