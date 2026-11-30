import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nuugr4b2c.css';
import '../../css/z/z475fobui.css';
import '../../css/p/ptzrygbau.css';
import '../../css/v/v68k3cb_e.css';
import '../../css/x/xjco7dvhk.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGnN8tfeRG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nuugr4b2c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z475fobui"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ptzrygbau"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v68k3cb_e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xjco7dvhk"/></g></mask><rect mask="url(#SVGnN8tfeRG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:venus-and-mars-filled",
	});
}

export default Component;
