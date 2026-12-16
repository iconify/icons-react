import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rkwei6x1h.css';
import '../../css/r/rsa3-i1gj.css';
import '../../css/w/w8_y7ac3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="rkwei6x1h"/><path class="rsa3-i1gj wm-k"/><path class="w8_y7ac3k wm-a"/></g>`,
		"fallback": "withicons:loader-pinwheel-sketch",
	});
}

export default Component;
