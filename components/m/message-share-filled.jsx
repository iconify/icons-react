import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w-a0stblj.css';
import '../../css/q/q6qksvdut.css';
import '../../css/k/koby4eb5q.css';
import '../../css/c/cumwmg8it.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w-a0stblj"/><path class="q6qksvdut"/><path class="koby4eb5q"/><path class="cumwmg8it"/></g>`,
		"fallback": "kineticons:message-share-filled",
	});
}

export default Component;
