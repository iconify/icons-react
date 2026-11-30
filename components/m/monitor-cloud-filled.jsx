import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/ophuftuqn.css';
import '../../css/m/m991pvdqn.css';
import '../../css/j/j8_7_znbm.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/g/gl3o38_gx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJG04Cbig" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ophuftuqn"/></mask><g mask="url(#SVGJG04Cbig)"><path class="m991pvdqn"/><path class="j8_7_znbm"/></g><path class="ffs26fbkv"/><path class="gl3o38_gx"/></g>`,
		"fallback": "kineticons:monitor-cloud-filled",
	});
}

export default Component;
