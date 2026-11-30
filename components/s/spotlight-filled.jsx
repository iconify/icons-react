import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/d0qhm1bun.css';
import '../../css/i/i_4higv0r.css';
import '../../css/f/fc8_q2vjr.css';
import '../../css/g/g-dnvxbva.css';
import '../../css/a/ayhuysrgp.css';
import '../../css/u/uoy_gqbem.css';
import '../../css/t/tw10oyxsm.css';
import '../../css/j/j--17rbfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbIdeibua" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="d0qhm1bun"/></mask><mask id="SVGIUZbLdwW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i_4higv0r"/></mask><g mask="url(#SVGbIdeibua)"><path class="fc8_q2vjr"/><path class="g-dnvxbva"/></g><path class="ayhuysrgp"/><path class="uoy_gqbem"/><path class="tw10oyxsm"/><g mask="url(#SVGIUZbLdwW)"><path class="j--17rbfs"/></g></g>`,
		"fallback": "kineticons:spotlight-filled",
	});
}

export default Component;
