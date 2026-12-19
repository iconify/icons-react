import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gvq8s0rov.css';
import '../../css/e/e-snfmbth.css';
import '../../css/i/id87399vc.css';
import '../../css/e/eq-adsbtt.css';
import '../../css/w/wqnwdsbla.css';
import '../../css/r/r8db4mbbn.css';
import '../../css/d/dbv6cubnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gvq8s0rov"/><path class="e-snfmbth"/><path class="id87399vc"/><path class="eq-adsbtt"/><path class="wqnwdsbla"/><path class="r8db4mbbn"/><path class="dbv6cubnv"/></g>`,
		"fallback": "fmicon:truck-time",
	});
}

export default Component;
