import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/m/mcc6f7brl.css';
import '../../css/r/rn_r0qbmy.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3LanIdoW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n73pbuwgr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z1_2f3d9v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mcc6f7brl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rn_r0qbmy"/></g></mask><rect mask="url(#SVG3LanIdoW)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-pull-request-filled",
	});
}

export default Component;
