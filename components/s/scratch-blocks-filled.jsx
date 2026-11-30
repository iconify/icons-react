import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dfwdacujx.css';
import '../../css/p/pvhw9nbov.css';
import '../../css/f/f-2uinjmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGlSiPASKy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dfwdacujx"/></mask><g mask="url(#SVGlSiPASKy)"><path class="pvhw9nbov"/><path class="f-2uinjmn"/></g></g>`,
		"fallback": "kineticons:scratch-blocks-filled",
	});
}

export default Component;
