import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kt8lhlban.css';
import '../../css/g/glwunmiak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kt8lhlban wm-k"/><circle class="glwunmiak"/></g>`,
		"fallback": "withicons:worm",
	});
}

export default Component;
