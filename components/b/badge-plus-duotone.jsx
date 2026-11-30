import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/o/ojzk1rb-g.css';
import '../../css/f/fm3jhdoaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="ojzk1rb-g"/><path class="fm3jhdoaf"/></g>`,
		"fallback": "kineticons:badge-plus-duotone",
	});
}

export default Component;
