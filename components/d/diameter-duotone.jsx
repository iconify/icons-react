import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/h/h7i_lgrlt.css';
import '../../css/o/oqeunrbqb.css';
import '../../css/j/jpvnn-b5h.css';
import '../../css/r/rz7nx2bxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="d5t4g0b0x"/><path class="h7i_lgrlt"/><path class="oqeunrbqb"/><path class="jpvnn-b5h"/><path class="rz7nx2bxz"/></g>`,
		"fallback": "kineticons:diameter-duotone",
	});
}

export default Component;
