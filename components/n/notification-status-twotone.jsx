import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/plb531jgb.css';
import '../../css/t/t--419wbt.css';
import '../../css/u/u70anxb1u.css';
import '../../css/d/dd4jqlbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="plb531jgb"/><path class="t--419wbt"/><path class="u70anxb1u"/><path class="dd4jqlbvr"/></g>`,
		"fallback": "fmicon:notification-status-twotone",
	});
}

export default Component;
