import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rb8lylb8e.css';
import '../../css/s/s_m2vr-5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rb8lylb8e"/><path class="s_m2vr-5j"/></g>`,
		"fallback": "fmicon:arrow-down-bulk",
	});
}

export default Component;
