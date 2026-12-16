import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/y/ybd_h6b1i.css';
import '../../css/p/p5nme5_ky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="wm-k ybd_h6b1i"/><path class="p5nme5_ky wm-a"/></g>`,
		"fallback": "withicons:cassette-tape-gloss",
	});
}

export default Component;
