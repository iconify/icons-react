import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvq8s0rov.css';
import '../../css/e/e-snfmbth.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/b/bjg5x60ac.css';
import '../../css/u/uojewjbfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gvq8s0rov"/><path class="e-snfmbth"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="bjg5x60ac"/><path class="uojewjbfr"/></g>`,
		"fallback": "fmicon:truck-tick",
	});
}

export default Component;
