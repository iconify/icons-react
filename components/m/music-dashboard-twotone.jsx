import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2cmpqgbf.css';
import '../../css/y/yljljac1y.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/q5l2owo1q.css';
import '../../css/j/jf54_7ghb.css';
import '../../css/b/btsd18b5v.css';
import '../../css/t/ttgjdsiqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2cmpqgbf"/><path class="yljljac1y"/><g class="n52mgrb1s"><path class="q5l2owo1q"/><path class="jf54_7ghb"/><path class="btsd18b5v"/><path class="ttgjdsiqw"/></g></g>`,
		"fallback": "fmicon:music-dashboard-twotone",
	});
}

export default Component;
