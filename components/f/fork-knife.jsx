import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d1qq7mbty.css';
import '../../css/t/tm4wlccsq.css';
import '../../css/m/mhvse0kbq.css';
import '../../css/o/o3gdhsofk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d1qq7mbty"/><path class="tm4wlccsq"/><path class="mhvse0kbq"/><path class="o3gdhsofk"/></g>`,
		"fallback": "biskit:fork-knife",
	});
}

export default Component;
