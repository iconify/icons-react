import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/ror03ybey.css';
import '../../css/o/o3xllubzx.css';
import '../../css/h/h032vn8-a.css';
import '../../css/d/dasu5kfqr.css';
import '../../css/i/ir0epc3pe.css';
import '../../css/t/txywr7wob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ror03ybey"/><path class="o3xllubzx"/><path class="h032vn8-a"/><path class="dasu5kfqr"/><path class="ir0epc3pe"/><path class="txywr7wob"/></g>`,
		"fallback": "biskit:calendar-add",
	});
}

export default Component;
