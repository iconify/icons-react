import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmwovd7ps.css';
import '../../css/y/y3zhu5w-e.css';
import '../../css/s/s078ohw9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qmwovd7ps wm-k"/><path class="y3zhu5w-e"/><path class="s078ohw9z wm-s"/></g>`,
		"fallback": "withicons:firecracker-string",
	});
}

export default Component;
