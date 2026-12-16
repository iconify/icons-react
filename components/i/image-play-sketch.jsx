import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nw9d4cb0e.css';
import '../../css/z/zlf3rqbkp.css';
import '../../css/m/mjs-f3vwn.css';
import '../../css/p/p8--h9b1v.css';
import '../../css/g/g2986ybkn.css';
import '../../css/s/swr_yzbwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="nw9d4cb0e"/><path class="wm-k zlf3rqbkp"/><path class="mjs-f3vwn wm-a"/><path class="p8--h9b1v wm-k"/><path class="g2986ybkn wm-a"/><path class="swr_yzbwy wm-s"/></g>`,
		"fallback": "withicons:image-play-sketch",
	});
}

export default Component;
