import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/si6g4gb1q.css';
import '../../css/s/sedz5oc8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="si6g4gb1q"/><path class="sedz5oc8h"/></g>`,
		"fallback": "kineticons:upvote-filled",
	});
}

export default Component;
