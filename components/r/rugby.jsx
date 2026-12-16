import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ekb3pxpsx.css';
import '../../css/o/o64ibpbki.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ekb3pxpsx"/><path class="o64ibpbki wm-a"/></g>`,
		"fallback": "withicons:rugby",
	});
}

export default Component;
