import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pn1izzbbg.css';
import '../../css/w/wc5icnb5g.css';
import '../../css/j/j7heflb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pn1izzbbg"/><path class="wc5icnb5g"/><path class="j7heflb0r"/></g>`,
		"fallback": "withicons:arrow-big-down-sketch",
	});
}

export default Component;
