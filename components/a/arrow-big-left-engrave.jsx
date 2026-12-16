import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/pcxwb6kiz.css';
import '../../css/x/x5ipc682a.css';
import '../../css/x/x7w_abykk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="pcxwb6kiz"/><path class="wm-shadow x5ipc682a"/><path class="x7w_abykk"/></g>`,
		"fallback": "withicons:arrow-big-left-engrave",
	});
}

export default Component;
