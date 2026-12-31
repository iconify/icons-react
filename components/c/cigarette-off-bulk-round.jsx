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

.rs3jjdm0l {
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-19-19a.999.999 0 1 1 1.414-1.414m14.846 4.601a1 1 0 1 1 .894-1.788c.469.234.895.559 1.205.986c.299.411.473.898.473 1.408c0 1.089-.746 1.928-1.678 2.394c-.204.103-.572.338-.572.606s.368.503.572.606a.999.999 0 1 1-.894 1.788c-.932-.466-1.678-1.305-1.678-2.394c0-.51.174-.997.473-1.408c.31-.427.736-.752 1.205-.986c.204-.103.572-.338.572-.606s-.368-.503-.572-.606M9 19a1 1 0 0 1-2 0v-4a1 1 0 0 1 2 0Z");
}

.zh1g0zbza {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m15 14l5.707 5.707A1 1 0 0 1 20 20H4a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2Z");
}
</style><g class="cuyn6tgcc"><path class="zh1g0zbza"/><path class="rs3jjdm0l"/></g>`,
		"fallback": "coolicons:cigarette-off-bulk-round",
	});
}

export default Component;
