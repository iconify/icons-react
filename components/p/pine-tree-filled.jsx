import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/orrvg8v6r.css';
import '../../css/z/zwgl8fabc.css';
import '../../css/z/z-g8vslsa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="orrvg8v6r"/><path class="zwgl8fabc"/><path class="z-g8vslsa"/></g>`,
		"fallback": "kineticons:pine-tree-filled",
	});
}

export default Component;
