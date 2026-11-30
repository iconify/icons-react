import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qheotmmjp.css';
import '../../css/u/uzmr-7bpi.css';
import '../../css/v/vh846bbpd.css';
import '../../css/z/zistk-b0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbo8fLeSz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qheotmmjp"/><path class="uzmr-7bpi"/></mask><g mask="url(#SVGbo8fLeSz)"><path class="vh846bbpd"/><path class="zistk-b0s"/></g></g>`,
		"fallback": "kineticons:message-square-reply-filled",
	});
}

export default Component;
