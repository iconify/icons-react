import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x1lhmhb_v.css';
import '../../css/z/z6wuv8bfv.css';
import '../../css/f/fubm5u-wy.css';
import '../../css/i/iasg9h7jr.css';
import '../../css/o/ojq9r7beo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k x1lhmhb_v"/><path class="wm-k z6wuv8bfv"/><path class="fubm5u-wy wm-k"/><path class="iasg9h7jr wm-k"/><path class="ojq9r7beo wm-k"/></g>`,
		"fallback": "withicons:beef-sketch",
	});
}

export default Component;
