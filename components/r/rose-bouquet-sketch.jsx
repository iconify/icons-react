import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/hmt12pb6f.css';
import '../../css/f/fgw0mhb0k.css';
import '../../css/m/mum2vq3xt.css';
import '../../css/p/pc_b6na8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="hmt12pb6f"/><path class="fgw0mhb0k wm-k"/><path class="mum2vq3xt wm-k"/><path class="pc_b6na8b wm-a"/></g>`,
		"fallback": "withicons:rose-bouquet-sketch",
	});
}

export default Component;
