import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xlp1_x6_j.css';
import '../../css/c/chfrfdpoe.css';
import '../../css/f/fopndwvih.css';
import '../../css/x/xy7oos4bm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="xlp1_x6_j"/><path class="chfrfdpoe wm-a"/><path class="fopndwvih wm-k"/><path class="wm-a xy7oos4bm"/></g>`,
		"fallback": "withicons:cassette-tape-sketch",
	});
}

export default Component;
