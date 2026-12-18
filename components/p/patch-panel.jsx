import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f-myx0t5h.css';
import '../../css/y/y0an81bxh.css';
import '../../css/g/gqi_96bmp.css';
import '../../css/p/pyb-ajbvz.css';
import '../../css/t/t9xa-3h_q.css';
import '../../css/j/j6jg99bda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="f-myx0t5h"/><circle class="y0an81bxh"/><circle class="gqi_96bmp"/><circle class="pyb-ajbvz"/><path class="t9xa-3h_q"/><line x1="12" x2="12" y1="12" y2="20.5"/><path class="j6jg99bda"/></g>`,
		"fallback": "nodo:patch-panel",
	});
}

export default Component;
