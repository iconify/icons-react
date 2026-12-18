import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9up3lbct.css';
import '../../css/a/a-_0tzb4d.css';
import '../../css/x/xmwvi_bwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c9up3lbct"/><path class="a-_0tzb4d"/><line x1="7.25" x2="16.75" y1="9.75" y2="9.75"/><path class="xmwvi_bwt"/></g>`,
		"fallback": "nodo:passport-check",
	});
}

export default Component;
