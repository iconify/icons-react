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
		"content": `<style>.bx_k__63v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 9H16C18.209 9 20 10.7908 20 13V15V18C20 20.2092 18.209 22 16 22H8C5.791 22 4 20.2092 4 18V15V13C4 10.7908 5.791 9 8 9H12Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.uaw_ytygv {
  fill-rule: evenodd;
  d: path("M6 13C6 11.8954 6.895 11 8 11H11V14H6V13ZM13 11H16C17.105 11 18 11.8954 18 13V14H13V11ZM11 9V6.2198L1.392 8.1414L1 6.1802L11.804 4.0194C11.808 4.0186 11.812 4.0177 11.817 4.0169L22.633 2L23 3.9662L13 5.8308V9H12H11Z");
}
</style><g class="cuyn6tgcc"><path class="bx_k__63v"/><path clip-rule="evenodd" class="uaw_ytygv"/></g>`,
		"fallback": "keyline-icons:cable-car-sharp-duotone",
	});
}

export default Component;
