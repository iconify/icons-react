import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bxk58dnta.css';
import '../../css/r/rt88grbya.css';
import '../../css/n/nywlbtbtv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bxk58dnta"/><rect class="rt88grbya"/><path class="nywlbtbtv"/><line x1="12" x2="12" y1="11.75" y2="15"/></g>`,
		"fallback": "nodo:battery-backup",
	});
}

export default Component;
