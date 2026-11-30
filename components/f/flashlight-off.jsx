import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tpcq6-b2m.css';
import '../../css/i/ipruotblm.css';
import '../../css/p/p6355bjnr.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/a-mm_w60t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tpcq6-b2m"/><path class="ipruotblm"/><path class="p6355bjnr"/><path class="sxs-rfblv"/><path class="a-mm_w60t"/></g>`,
		"fallback": "kineticons:flashlight-off",
	});
}

export default Component;
