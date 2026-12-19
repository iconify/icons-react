import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skwzbf0wl.css';
import '../../css/b/bfx8flbhj.css';
import '../../css/w/w4c_oib4u.css';
import '../../css/o/ouu8mcc3g.css';
import '../../css/c/cdog9ibce.css';
import '../../css/j/j-1ahbhja.css';
import '../../css/y/y6rijx18f.css';
import '../../css/e/edzd0nq7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skwzbf0wl"/><path class="bfx8flbhj"/><path class="w4c_oib4u"/><path class="ouu8mcc3g"/><path class="cdog9ibce"/><path class="j-1ahbhja"/><path class="y6rijx18f"/><path class="edzd0nq7a"/></g>`,
		"fallback": "fmicon:hashtag-down-broken",
	});
}

export default Component;
