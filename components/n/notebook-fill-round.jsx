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
		"content": `<style>.jc-m_ibos {
  fill: currentColor;
  d: path("M9 21V3h7a5 5 0 0 1 5 5v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 21ZM7 3.099v17.802A5.01 5.01 0 0 1 3 16V8a5.01 5.01 0 0 1 4-4.901M12 7a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2Zm4 4h-4a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2");
}
</style><path class="jc-m_ibos"/>`,
		"fallback": "coolicons:notebook-fill-round",
	});
}

export default Component;
