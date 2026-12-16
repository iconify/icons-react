import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sga0v0bji.css';
import '../../css/x/xd2ijmb4k.css';
import '../../css/x/x7q-0h59l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sga0v0bji wm-a"/><path class="xd2ijmb4k"/><path class="wm-a x7q-0h59l"/></g>`,
		"fallback": "withicons:list-video-duo",
	});
}

export default Component;
