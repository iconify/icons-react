import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/x90b0bb4x.css';
import '../../css/w/wftd9jbej.css';
import '../../css/i/ihxw8tboz.css';
import '../../css/k/kbaif6bat.css';
import '../../css/o/o9xhewbov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="x90b0bb4x"/><path class="wftd9jbej wm-k"/><path class="ihxw8tboz wm-k"/><path class="kbaif6bat wm-a"/><path class="o9xhewbov wm-s"/></g>`,
		"fallback": "withicons:whale-sketch",
	});
}

export default Component;
