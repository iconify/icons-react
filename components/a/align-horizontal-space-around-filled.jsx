import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/amjj_fbyr.css';
import '../../css/v/v0fxdeben.css';
import '../../css/y/y9zno3b_s.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgm16W39M" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="amjj_fbyr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v0fxdeben"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y9zno3b_s"/></g></mask><rect mask="url(#SVGgm16W39M)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:align-horizontal-space-around-filled",
	});
}

export default Component;
