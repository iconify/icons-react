import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/f/fdrhrebvq.css';
import '../../css/t/t08j5yq1u.css';
import '../../css/x/xdch0abvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="fdrhrebvq"/><path class="t08j5yq1u"/><path class="xdch0abvt"/></g>`,
		"fallback": "fmicon:receive-square-outline",
	});
}

export default Component;
