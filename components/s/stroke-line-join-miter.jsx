import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/notmamn6t.css';
import '../../css/g/gh9g7e1nd.css';
import '../../css/j/jfr8oub-h.css';
import '../../css/y/y3m__234k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="notmamn6t"/><path class="gh9g7e1nd"/><path class="jfr8oub-h"/><path class="y3m__234k"/></g>`,
		"fallback": "kineticons:stroke-line-join-miter",
	});
}

export default Component;
