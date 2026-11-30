import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/m/mhc0t8j4j.css';
import '../../css/g/gyhn2rx9u.css';
import '../../css/t/t0r_9sbeh.css';
import '../../css/d/djpoe8q0c.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdjZDZbqB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpqeanbke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mhc0t8j4j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gyhn2rx9u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t0r_9sbeh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="djpoe8q0c"/></g></mask><rect mask="url(#SVGdjZDZbqB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-end-filled",
	});
}

export default Component;
