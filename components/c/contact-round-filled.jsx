import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nyfpzb6sx.css';
import '../../css/c/cczgbw_mc.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';
import '../../css/m/mf24v3b9v.css';
import '../../css/r/r9ftplb1u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9Smhydwp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nyfpzb6sx"/><path class="cczgbw_mc"/></mask><g mask="url(#SVG9Smhydwp)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g><path class="mf24v3b9v"/><path class="r9ftplb1u"/></g>`,
		"fallback": "kineticons:contact-round-filled",
	});
}

export default Component;
