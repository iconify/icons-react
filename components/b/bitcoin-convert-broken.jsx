import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/drw5esgth.css';
import '../../css/i/i1hv5gbts.css';
import '../../css/k/koenv7b1l.css';
import '../../css/y/y5l49mb2y.css';
import '../../css/u/ut9-2ub9b.css';
import '../../css/g/g1ma_2tob.css';
import '../../css/i/iml4cf35r.css';
import '../../css/v/vqdct5buq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="drw5esgth"/><path class="i1hv5gbts"/><path class="koenv7b1l"/><path class="y5l49mb2y"/><path class="ut9-2ub9b"/><path class="g1ma_2tob"/><path class="iml4cf35r"/><path class="vqdct5buq"/></g>`,
		"fallback": "fmicon:bitcoin-convert-broken",
	});
}

export default Component;
