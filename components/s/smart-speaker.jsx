import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n4lx3cc9h.css';
import '../../css/o/o3-4i7b6c.css';
import '../../css/y/ylxodbhng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n4lx3cc9h"/><path class="o3-4i7b6c"/><path class="ylxodbhng"/></g>`,
		"fallback": "kubai-line:smart-speaker",
	});
}

export default Component;
