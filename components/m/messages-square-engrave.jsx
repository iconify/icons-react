import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/w/wmk-rfb3k.css';
import '../../css/t/t9uwc0jmc.css';
import '../../css/r/r8p5x9tyo.css';
import '../../css/m/m883d4bwv.css';
import '../../css/z/zn7q-ccnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k wmk-rfb3k"/><path class="t9uwc0jmc wm-a"/><path class="r8p5x9tyo wm-shadow"/><path class="m883d4bwv wm-k"/><path class="wm-a zn7q-ccnq"/></g>`,
		"fallback": "withicons:messages-square-engrave",
	});
}

export default Component;
