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

.vddrqkb7g {
  d: path("M13 18c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1Z");
}

.xrpmrsbaw {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2.954 16.131a9.944 9.944 0 1 1 18.955-4.966a.999.999 0 0 1-1.703.791l-.081-.081a3.006 3.006 0 0 0-4.25 0l-4 4a3.06 3.06 0 0 0-.879 1.892a1 1 0 0 1-.238.565l-2 2.321a1 1 0 0 1-.562.328l-5 1a1 1 0 0 1-1.177-1.177Z");
}
</style><g class="cuyn6tgcc"><path class="xrpmrsbaw"/><path class="vddrqkb7g"/></g>`,
		"fallback": "coolicons:chat-circle-edit-corner-bulk-round",
	});
}

export default Component;
