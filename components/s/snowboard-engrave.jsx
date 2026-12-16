import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fbl-babix.css';
import '../../css/g/gmxk5fovp.css';
import '../../css/v/vgu8yivvc.css';
import '../../css/y/y-p5_8b4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fbl-babix wm-k"/><path class="gmxk5fovp wm-shadow"/><path class="vgu8yivvc wm-k"/><path class="wm-a y-p5_8b4y"/></g>`,
		"fallback": "withicons:snowboard-engrave",
	});
}

export default Component;
