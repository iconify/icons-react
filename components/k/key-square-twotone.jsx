import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/y/ycid8syad.css';
import '../../css/b/bx-70_n_j.css';
import '../../css/m/mqly5y0_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="ycid8syad"/><path class="bx-70_n_j"/><path class="mqly5y0_b"/></g></g>`,
		"fallback": "fmicon:key-square-twotone",
	});
}

export default Component;
