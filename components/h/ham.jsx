import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mxm2ngb_h.css';
import '../../css/d/djhfxewpz.css';
import '../../css/a/aabxhwbsn.css';
import '../../css/z/zih6x7bfa.css';
import '../../css/p/pe7disurl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="mxm2ngb_h wm-shadow"/><path class="djhfxewpz"/><path class="aabxhwbsn"/><path class="zih6x7bfa"/><path class="pe7disurl"/></g>`,
		"fallback": "withicons-retro:ham",
	});
}

export default Component;
