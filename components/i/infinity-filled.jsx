import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f2qerw17t.css';
import '../../css/k/km587jb6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="f2qerw17t"/><path class="km587jb6b"/></g>`,
		"fallback": "kineticons:infinity-filled",
	});
}

export default Component;
