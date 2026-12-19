import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/b/bgxd9fq5b.css';
import '../../css/x/xdivfztlo.css';
import '../../css/v/v8gx07lff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q9_m3jb2i"/><path class="bgxd9fq5b"/><path class="xdivfztlo"/><path class="v8gx07lff"/></g>`,
		"fallback": "fmicon:battery-disable-bulk",
	});
}

export default Component;
