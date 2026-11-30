import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/stz216bml.css';
import '../../css/x/x6pq6gb9i.css';
import '../../css/d/d3_-5tbno.css';
import '../../css/m/m4cn4t9np.css';
import '../../css/k/k8pwn6lid.css';
import '../../css/q/qccyb1bcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGo9TAIdjc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="stz216bml"/></mask><g mask="url(#SVGo9TAIdjc)"><path class="x6pq6gb9i"/><path class="d3_-5tbno"/></g><path class="m4cn4t9np"/><path class="k8pwn6lid"/><path class="qccyb1bcd"/></g>`,
		"fallback": "kineticons:door-open-filled",
	});
}

export default Component;
