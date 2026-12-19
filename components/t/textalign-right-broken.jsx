import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ufter-yrf.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/f/filyedt1a.css';
import '../../css/h/hzuty3bse.css';
import '../../css/g/gclkojrzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ufter-yrf"/><path class="fedpg_vtg"/><path class="filyedt1a"/><path class="hzuty3bse"/><path class="gclkojrzo"/></g>`,
		"fallback": "fmicon:textalign-right-broken",
	});
}

export default Component;
