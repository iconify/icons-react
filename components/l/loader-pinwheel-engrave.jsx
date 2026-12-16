import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fo5qzxdwn.css';
import '../../css/h/hm9dey-ai.css';
import '../../css/y/yw4fz_b6b.css';
import '../../css/a/arbw79vuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fo5qzxdwn"/><path class="hm9dey-ai wm-shadow"/><path class="yw4fz_b6b"/><path class="arbw79vuh"/></g>`,
		"fallback": "withicons:loader-pinwheel-engrave",
	});
}

export default Component;
