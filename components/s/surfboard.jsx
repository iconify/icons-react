import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rkeae_vxm.css';
import '../../css/k/knh1k_bjr.css';
import '../../css/s/s0hm0nbmn.css';
import '../../css/t/tg0iqiwma.css';
import '../../css/v/vhyvv_b6f.css';
import '../../css/h/h94h35beh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rkeae_vxm wm-shadow"/><path class="knh1k_bjr"/><path class="s0hm0nbmn"/><path class="tg0iqiwma"/><path class="vhyvv_b6f"/><path class="h94h35beh wm-a"/></g>`,
		"fallback": "withicons-retro:surfboard",
	});
}

export default Component;
