import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yht9xyg4o.css';
import '../../css/y/yp86rinqc.css';
import '../../css/m/m74n0xbyh.css';
import '../../css/d/dd69y0k9u.css';
import '../../css/m/moyxkuoaa.css';
import '../../css/e/e24bzcbcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="yht9xyg4o"/><path class="yp86rinqc"/><path class="m74n0xbyh"/><path class="dd69y0k9u"/><path class="moyxkuoaa"/><path class="e24bzcbcs"/></g>`,
		"fallback": "fmicon:rocket-broken",
	});
}

export default Component;
