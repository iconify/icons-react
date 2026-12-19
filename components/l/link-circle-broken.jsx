import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g5w9pf8li.css';
import '../../css/o/o_3_z3j8n.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g5w9pf8li"/><path class="o_3_z3j8n"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:link-circle-broken",
	});
}

export default Component;
