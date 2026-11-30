import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c6cyw1buq.css';
import '../../css/k/ki3biobba.css';
import '../../css/c/cowmgibza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c6cyw1buq"/><path class="ki3biobba"/><path class="cowmgibza"/></g>`,
		"fallback": "kineticons:download-filled",
	});
}

export default Component;
