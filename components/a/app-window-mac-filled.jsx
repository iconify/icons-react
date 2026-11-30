import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/ms4l2cz3c.css';
import '../../css/h/hr6c827oc.css';
import '../../css/m/mp8niwsyl.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMCdtabpO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ms4l2cz3c"/><path class="hr6c827oc"/><path class="mp8niwsyl"/></mask><g mask="url(#SVGMCdtabpO)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`,
		"fallback": "kineticons:app-window-mac-filled",
	});
}

export default Component;
