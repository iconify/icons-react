import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/d/d1rrxjb6g.css';
import '../../css/j/jbj4_26xp.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbPz57nAX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpqeanbke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mhc0t8j4j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d1rrxjb6g"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jbj4_26xp"/></g></mask><rect mask="url(#SVGbPz57nAX)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-check-filled",
	});
}

export default Component;
