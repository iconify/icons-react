import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/k/kmo764bpo.css';
import '../../css/a/a7buxybmn.css';
import '../../css/t/tkoyf1bbv.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGlS7TceKu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="kmo764bpo"/><path class="a7buxybmn"/><path class="tkoyf1bbv"/></mask><g mask="url(#SVGlS7TceKu)"><path class="vh846bbpd"/><path class="zistk-b0s"/></g></g>`,
		"fallback": "kineticons:message-text-filled",
	});
}

export default Component;
