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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.fhwc_db0v {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20 13h-3.981A2.993 2.993 0 0 0 13 16.019V20c-.002.252.028.507.09.751A1 1 0 0 1 12.134 22A10 10 0 1 1 22 12.134a1 1 0 0 1-1.249.956A3 3 0 0 0 20 13");
}

.v8-ng-a1f {
  d: path("M9.025 11h5.95c-.085-1.653-.386-3.441-1.06-4.958c-.259-.582-.581-1.166-1.047-1.61C12.634 4.209 12.336 4 12 4s-.634.209-.868.432c-.466.444-.788 1.028-1.047 1.61C9.411 7.559 9.11 9.347 9.025 11m-2.002 2H3a1 1 0 0 1 0-2h4.023c.09-1.935.446-3.994 1.234-5.77c.366-.823.839-1.621 1.496-2.247C10.372 2.394 11.132 2 12 2c1.848.001 3.066 1.708 3.743 3.23c.788 1.776 1.144 3.835 1.234 5.77H21a1 1 0 0 1 0 2H9.025c.084 1.64.381 3.407 1.042 4.916c.256.586.575 1.171 1.035 1.623c.234.229.53.449.87.461a.999.999 0 0 1-.07 1.998c-.856-.03-1.599-.441-2.201-1.031c-.643-.632-1.107-1.428-1.466-2.249c-.773-1.764-1.123-3.8-1.212-5.718M18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="fhwc_db0v"/><path class="v8-ng-a1f"/></g>`,
		"fallback": "coolicons:globe-close-corner-bulk-sharp",
	});
}

export default Component;
