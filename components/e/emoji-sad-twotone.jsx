import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/z/zhg786_3t.css';
import '../../css/o/o4hsq-n_o.css';
import '../../css/c/cu-966bsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="zhg786_3t"/><path class="o4hsq-n_o"/><path class="cu-966bsi"/></g>`,
		"fallback": "fmicon:emoji-sad-twotone",
	});
}

export default Component;
