import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qadnnsk5f.css';
import '../../css/z/zjps7x0vd.css';
import '../../css/x/xgd-yeifr.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="qadnnsk5f"/><path class="zjps7x0vd"/><path class="xgd-yeifr"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:colors-square-twotone",
	});
}

export default Component;
