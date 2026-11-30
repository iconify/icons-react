import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cw-f85bhf.css';
import '../../css/e/e7znfcb5e.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGNWar7kcp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cw-f85bhf"/><path class="e7znfcb5e"/></mask><g mask="url(#SVGNWar7kcp)"><path class="vh846bbpd"/><path class="zistk-b0s"/></g></g>`,
		"fallback": "kineticons:message-quote-filled",
	});
}

export default Component;
