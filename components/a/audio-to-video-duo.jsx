import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iaolnid5s.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/upt9s283v.css';
import '../../css/l/ll3__6q8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iaolnid5s secondary"/><g class="dt0cm9dhy primary"><path class="upt9s283v"/><path class="ll3__6q8w"/></g>`,
		"fallback": "iconaut:audio-to-video-duo",
	});
}

export default Component;
