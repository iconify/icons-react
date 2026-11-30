import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z3qpqqbtw.css';
import '../../css/z/z92l9vl0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z3qpqqbtw"/><path class="z92l9vl0q"/></g>`,
		"fallback": "kineticons:refresh-duotone",
	});
}

export default Component;
