import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjf_wfbgt.css';
import '../../css/u/u0xjm1b3d.css';
import '../../css/j/jo6pj7bdp.css';
import '../../css/g/g_2rfpaoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zjf_wfbgt"/><path class="u0xjm1b3d"/><path class="jo6pj7bdp"/><path class="g_2rfpaoz"/></g>`,
		"fallback": "fmicon:wifi",
	});
}

export default Component;
