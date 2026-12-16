import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vcd0ymb_s.css';
import '../../css/p/p4uv5rblx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vcd0ymb_s wm-k"/><path class="p4uv5rblx wm-deco"/></g>`,
		"fallback": "withicons:hand-helping-solid",
	});
}

export default Component;
