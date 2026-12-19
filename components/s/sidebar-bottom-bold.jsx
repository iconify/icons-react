import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qez3t67vt.css';
import '../../css/d/dfrxg7pdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qez3t67vt"/><path class="dfrxg7pdw"/></g>`,
		"fallback": "fmicon:sidebar-bottom-bold",
	});
}

export default Component;
