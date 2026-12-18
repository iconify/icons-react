import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h5qcv9_qh.css';
import '../../css/o/oyn5c_bfz.css';
import '../../css/h/hmexbrb6x.css';
import '../../css/d/dmzu3ubtm.css';
import '../../css/g/ga4yfyb2a.css';
import '../../css/o/o6238ubzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="h5qcv9_qh"/><circle class="oyn5c_bfz"/><circle class="hmexbrb6x"/><circle class="dmzu3ubtm"/><line x1="8.75" x2="15" y1="6.5" y2="6.5"/><path class="ga4yfyb2a"/><line x1="17.25" x2="14.25" y1="9.25" y2="14.5"/><path class="o6238ubzd"/><line x1="9.75" x2="6.75" y1="14.5" y2="9.25"/></g>`,
		"fallback": "nodo:state-machine",
	});
}

export default Component;
