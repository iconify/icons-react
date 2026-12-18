import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n5psi1blj.css';
import '../../css/y/y1asvwc7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n5psi1blj"/><path class="y1asvwc7p"/></g>`,
		"fallback": "kubai-line:person-running",
	});
}

export default Component;
