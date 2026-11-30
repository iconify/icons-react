import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s2ijjl9he.css';
import '../../css/b/bro-cvv4o.css';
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
		"content": `<g class="dt0cm9dhy"><path class="s2ijjl9he"/><path class="bro-cvv4o"/><path class="sqfdws_dg"/><path class="tqi_kabmz"/><path class="uw7-d-nma"/><path class="k2mscx2gv"/></g>`,
		"fallback": "kineticons:image-down-filled",
	});
}

export default Component;
