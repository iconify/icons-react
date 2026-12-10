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

.dydmlrbqc {
  fill-rule: evenodd;
  d: path("M6 13C6 11.8954 6.895 11 8 11H11V14H6V13ZM13 11H16C17.105 11 18 11.8954 18 13V14H13V11ZM11 9V6.2198L2.196 7.9806C1.655 8.0889 1.128 7.7377 1.019 7.1961C0.911 6.6546 1.262 6.1277 1.804 6.0194L11.784 4.0233C11.797 4.0206 11.809 4.0182 11.821 4.0159L21.804 2.0194C22.345 1.9111 22.872 2.2623 22.981 2.8039C23.089 3.3454 22.738 3.8723 22.196 3.9806L13 5.8198V9H12H11Z");
}
</style><g class="cuyn6tgcc"><path class="bx_k__63v"/><path clip-rule="evenodd" class="dydmlrbqc"/></g>`,
		"fallback": "keyline-icons:cable-car-duotone",
	});
}

export default Component;
