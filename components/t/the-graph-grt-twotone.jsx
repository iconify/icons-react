import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/x/xrtmn5bbs.css';
import '../../css/q/qhxtvdh8q.css';
import '../../css/m/me6q80gxw.css';
import '../../css/j/jrai67aqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="xrtmn5bbs"/><path class="qhxtvdh8q"/><path class="me6q80gxw"/><path class="jrai67aqg"/></g>`,
		"fallback": "fmicon:the-graph-grt-twotone",
	});
}

export default Component;
