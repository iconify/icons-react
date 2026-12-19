import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3iumdb2f.css';
import '../../css/u/u1ddvoghd.css';
import '../../css/o/on_-lpbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p3iumdb2f"/><path class="u1ddvoghd"/><path class="on_-lpbrn"/></g>`,
		"fallback": "fmicon:bitcoin-refresh-bold",
	});
}

export default Component;
