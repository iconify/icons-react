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
		"content": `<style>.abfplkb1t {
  d: path("M3 7V5.999A3 3 0 0 1 6 3h4a1 1 0 0 1 0 2H6l-.05.001h-.001A.984.984 0 0 0 5 6v1a.997.997 0 0 0 1 1h3a1 1 0 0 1 0 2H5.999c-.796 0-1.56-.317-2.122-.881A3 3 0 0 1 3 7m7 6h8a1 1 0 0 1 0 2h-8a1 1 0 0 1 0-2m4 4h.01a1 1 0 0 1 0 2H14a1 1 0 0 1 0-2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.wzh9hqfxa {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 3a2.64 2.64 0 0 1 2.588 3.157l-1.531 7.659c.604.569.945 1.354.943 2.184v3a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3v-3c0-.83.338-1.617.943-2.184L7.412 6.157A2.638 2.638 0 0 1 10 3h2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1Z");
}
</style><g class="cuyn6tgcc"><path class="wzh9hqfxa"/><path class="abfplkb1t"/></g>`,
		"fallback": "coolicons:blender-bulk-round",
	});
}

export default Component;
