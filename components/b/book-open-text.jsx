import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/iohu3hbkp.css';
import '../../css/z/zzy_1qa3g.css';
import '../../css/h/h0ra7xbop.css';
import '../../css/s/s379n19ap.css';
import '../../css/y/ydhqbutbk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="iohu3hbkp wm-shadow"/><path class="wm-shadow zzy_1qa3g"/><path class="h0ra7xbop"/><path class="s379n19ap"/><path class="ydhqbutbk"/></g>`,
		"fallback": "withicons-brutal:book-open-text",
	});
}

export default Component;
