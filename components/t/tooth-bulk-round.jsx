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

.qak3usllf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 2.764C12.901 2.215 13.955 2 15 2a4.995 4.995 0 0 1 5 5a37 37 0 0 1-.161 3.662c-.164 1.634-.524 3.241-.688 4.875A35 35 0 0 0 19 19a3.001 3.001 0 0 1-6 0v-1a1 1 0 0 0-2 0v1a3 3 0 0 1-6 0a35 35 0 0 0-.151-3.463c-.164-1.634-.524-3.241-.688-4.875A37 37 0 0 1 4 7a4.995 4.995 0 0 1 5-5c1.045 0 2.099.215 3 .764");
}

.u3il-wboe {
  d: path("M12 2.764C12.901 2.215 13.955 2 15 2a4.995 4.995 0 0 1 5 5a37 37 0 0 1-.161 3.662c-.164 1.634-.524 3.241-.688 4.875A35 35 0 0 0 19 19a3.001 3.001 0 0 1-6 0v-1a1 1 0 0 0-2 0v1a3 3 0 0 1-6 0a35 35 0 0 0-.151-3.463c-.164-1.634-.524-3.241-.688-4.875A37 37 0 0 1 4 7a4.995 4.995 0 0 1 5-5c1.045 0 2.099.215 3 .764M9 19v-1a3 3 0 1 1 6 0v1a1.001 1.001 0 0 0 2 0a37 37 0 0 1 .161-3.662c.164-1.634.524-3.241.688-4.875A35 35 0 0 0 18 7a2.997 2.997 0 0 0-3-3a4.3 4.3 0 0 0-1.341.189a2.8 2.8 0 0 0-1 .564c-.378.329-.94.329-1.318 0C10.688 4.181 9.849 4 9 4c-.799 0-1.558.312-2.121.879A2.98 2.98 0 0 0 6 7a35 35 0 0 0 .151 3.463c.164 1.634.524 3.241.688 4.875Q7.01 17.165 7 19a1 1 0 0 0 1.387.922A.99.99 0 0 0 9 19");
}
</style><g class="cuyn6tgcc"><path class="qak3usllf"/><path class="u3il-wboe"/></g>`,
		"fallback": "coolicons:tooth-bulk-round",
	});
}

export default Component;
