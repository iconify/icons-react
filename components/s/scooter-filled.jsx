import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/juf4x5l-c.css';
import '../../css/o/om9q-0iid.css';
import '../../css/q/qg30-0bpg.css';
import '../../css/t/tk3r1ikjd.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGk1LBweJt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="juf4x5l-c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="om9q-0iid"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qg30-0bpg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tk3r1ikjd"/></g></mask><rect mask="url(#SVGk1LBweJt)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:scooter-filled",
	});
}

export default Component;
