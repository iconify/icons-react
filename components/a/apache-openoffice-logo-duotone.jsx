import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gzm7j0dyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gzm7j0dyf"/><path class="gzm7j0dyf"/></g>`,
		"fallback": "kineticons:apache-openoffice-logo-duotone",
	});
}

export default Component;
