import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z38v33b1p.css';
import '../../css/j/j5v1fcc7y.css';
import '../../css/h/h05vz1bgi.css';
import '../../css/j/jq-brsbev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z38v33b1p"/><path class="j5v1fcc7y"/><path class="h05vz1bgi"/><path class="jq-brsbev"/></g>`,
		"fallback": "kineticons:picture-in-picture-filled",
	});
}

export default Component;
