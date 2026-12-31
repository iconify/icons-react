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

.krro5swsk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m20.001 13.166l-5.885 1.962a3.006 3.006 0 0 0-1.241 4.997l.175.181a1 1 0 0 1-.685 1.693a10 10 0 0 1-2.968-.341a10 10 0 0 1-2.683-1.168A9.997 9.997 0 0 1 4.799 5.062A10 10 0 0 1 22 12a1 1 0 0 1-1 1a3 3 0 0 0-.999.166");
}

.yzehrzi9c {
  d: path("M9.025 11h5.95c-.085-1.653-.386-3.441-1.06-4.958c-.259-.582-.581-1.166-1.047-1.61C12.634 4.209 12.336 4 12 4s-.634.209-.868.432c-.466.444-.788 1.028-1.047 1.61C9.411 7.559 9.11 9.347 9.025 11m-2.002 2H3a1 1 0 0 1 0-2h4.023c.09-1.935.446-3.994 1.234-5.77c.366-.823.839-1.621 1.496-2.247C10.372 2.394 11.132 2 12 2c1.848.001 3.066 1.708 3.743 3.23c.788 1.776 1.144 3.835 1.234 5.77H21a1 1 0 0 1 0 2h-4.021l-.01.154A1 1 0 0 1 14.975 13h-5.95c.08 1.544.341 3.147.906 4.59c.237.602.53 1.197.943 1.699c.233.283.521.567.882.674a1.001 1.001 0 0 1-.57 1.918c-.747-.223-1.367-.727-1.856-1.321c-.547-.665-.947-1.441-1.26-2.24c-.659-1.679-.964-3.523-1.047-5.32M17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="krro5swsk"/><path class="yzehrzi9c"/></g>`,
		"fallback": "coolicons:globe-check-corner-bulk-round",
	});
}

export default Component;
