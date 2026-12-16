import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/f35oy_83f.css';
import '../../css/f/f4z9utbkj.css';
import '../../css/z/ze0j0g76u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="f35oy_83f"/><path class="f4z9utbkj wm-k"/><path class="wm-a ze0j0g76u"/></g>`,
		"fallback": "withicons:square-play-sketch",
	});
}

export default Component;
