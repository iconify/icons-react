import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/igk2h08ry.css';
import '../../css/q/qq13glfme.css';
import '../../css/i/ip_xu-lny.css';
import '../../css/u/ui_k-7b0d.css';
import '../../css/j/jak4b-b5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="igk2h08ry wm-k"/><path class="qq13glfme wm-a"/><path class="ip_xu-lny wm-shadow"/><path class="ui_k-7b0d wm-k"/><path class="jak4b-b5c wm-a"/></g>`,
		"fallback": "withicons:lamp-floor-engrave",
	});
}

export default Component;
