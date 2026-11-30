import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gxw93jysw.css';
import '../../css/d/ddy76vbex.css';
import '../../css/s/s9nciw7qz.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/u/uwo_1614e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG82Za5c6A" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gxw93jysw"/></mask><mask id="SVGk4BSQdGY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ddy76vbex"/></mask><g mask="url(#SVG82Za5c6A)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g><g mask="url(#SVGk4BSQdGY)"><path class="uwo_1614e"/></g></g>`,
		"fallback": "kineticons:circle-slash-2-filled",
	});
}

export default Component;
