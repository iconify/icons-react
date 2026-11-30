import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-3ng_syv.css';
import '../../css/a/a523h9bda.css';
import '../../css/c/c5khominx.css';
import '../../css/o/owq_nh8-i.css';
import '../../css/f/f213l48bx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k-3ng_syv"/><path class="a523h9bda"/><path class="c5khominx"/><path class="owq_nh8-i"/><path class="f213l48bx"/></g>`,
		"fallback": "kineticons:cloud-rain-wind-duotone",
	});
}

export default Component;
