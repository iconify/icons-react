import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qmrfq2pcq.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';
import '../../css/p/p28uvoboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qmrfq2pcq"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/><path class="p28uvoboj"/></g>`,
		"fallback": "fmicon:convertshape-2-broken",
	});
}

export default Component;
