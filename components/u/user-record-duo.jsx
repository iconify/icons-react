import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipfndn9xl.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pa8yh859y.css';
import '../../css/d/dwnkyxbif.css';
import '../../css/i/i0k_qebez.css';
import '../../css/p/p5wrtcb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ipfndn9xl secondary"/><g class="dt0cm9dhy primary"><path class="pa8yh859y"/><path class="dwnkyxbif"/><path class="i0k_qebez"/><path class="p5wrtcb1s"/></g>`,
		"fallback": "iconaut:user-record-duo",
	});
}

export default Component;
