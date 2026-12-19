import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mos8oxbot.css';
import '../../css/c/cqm35ob4n.css';
import '../../css/x/x2twb8bpr.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mos8oxbot"/><path class="cqm35ob4n"/><path class="x2twb8bpr"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/></g>`,
		"fallback": "fmicon:3d-rotate-broken",
	});
}

export default Component;
