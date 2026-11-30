import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iqlqatclm.css';
import '../../css/r/r_41s7mdv.css';
import '../../css/h/hqqerbryy.css';
import '../../css/o/o15i6bbku.css';
import '../../css/g/gmhlw_2lu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdPAiyIFD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iqlqatclm"/></mask><g mask="url(#SVGdPAiyIFD)"><path class="r_41s7mdv"/><path class="hqqerbryy"/><path class="o15i6bbku"/></g><path class="gmhlw_2lu"/></g>`,
		"fallback": "kineticons:shield-house-filled",
	});
}

export default Component;
