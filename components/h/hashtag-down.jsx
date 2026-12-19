import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rm-aplbwq.css';
import '../../css/w/w4c_oib4u.css';
import '../../css/o/ouu8mcc3g.css';
import '../../css/m/m3wlm7b-i.css';
import '../../css/k/kwmzg1bsq.css';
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
		"content": `<g class="hntgybcog"><path class="rm-aplbwq"/><path class="w4c_oib4u"/><path class="ouu8mcc3g"/><path class="m3wlm7b-i"/><path class="kwmzg1bsq"/><path class="y6rijx18f"/><path class="edzd0nq7a"/></g>`,
		"fallback": "fmicon:hashtag-down",
	});
}

export default Component;
