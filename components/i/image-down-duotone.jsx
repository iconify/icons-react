import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t4p_68bgn.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/t/tqi_kabmz.css';
import '../../css/u/uw7-d-nma.css';
import '../../css/k/k2mscx2gv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t4p_68bgn"/><path class="sqfdws_dg"/><path class="tqi_kabmz"/><path class="uw7-d-nma"/><path class="k2mscx2gv"/><path class="sqfdws_dg"/></g>`,
		"fallback": "kineticons:image-down-duotone",
	});
}

export default Component;
