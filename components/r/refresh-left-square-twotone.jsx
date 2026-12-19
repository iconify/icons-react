import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/ajj3zzbjm.css';
import '../../css/w/wv_-5yb_q.css';
import '../../css/r/r_gj3s_0b.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ajj3zzbjm"/><path class="wv_-5yb_q"/><path class="r_gj3s_0b"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:refresh-left-square-twotone",
	});
}

export default Component;
