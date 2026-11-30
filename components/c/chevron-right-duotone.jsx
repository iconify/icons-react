import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s94ovgz7g.css';
import '../../css/t/tynvjns9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s94ovgz7g"/><path class="tynvjns9b"/></g>`,
		"fallback": "kineticons:chevron-right-duotone",
	});
}

export default Component;
