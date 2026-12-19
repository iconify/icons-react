import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/txzaf1u5e.css';
import '../../css/j/j_v1ybb4w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="txzaf1u5e"/><path class="j_v1ybb4w"/></g>`,
		"fallback": "fmicon:home-3-bulk",
	});
}

export default Component;
