import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o3tkexboj.css';
import '../../css/q/q-4_wdsnq.css';
import '../../css/e/e3b195biw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o3tkexboj wm-k"/><path class="q-4_wdsnq wm-a"/><path class="e3b195biw wm-s"/></g>`,
		"fallback": "withicons:git-cherry-pick-solid",
	});
}

export default Component;
