import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nvznhrbup.css';
import '../../css/d/dgubouvby.css';
import '../../css/r/r624idboy.css';
import '../../css/t/temlpym5d.css';
import '../../css/d/d0dcecbsg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="nvznhrbup wm-k"/><path class="dgubouvby wm-a"/><path class="r624idboy wm-shadow"/><path class="temlpym5d wm-k"/><path class="d0dcecbsg wm-a"/></g>`,
		"fallback": "withicons:rat-engrave",
	});
}

export default Component;
