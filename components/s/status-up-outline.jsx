import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/di_26t1ii.css';
import '../../css/a/acg4b9_6y.css';
import '../../css/u/u1a6urnet.css';
import '../../css/m/m4xig31nm.css';
import '../../css/z/zf1xukb9i.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="di_26t1ii"/><path class="acg4b9_6y"/><path class="u1a6urnet"/><path class="m4xig31nm"/><path class="zf1xukb9i"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:status-up-outline",
	});
}

export default Component;
