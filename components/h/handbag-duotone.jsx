import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/ldyya2-mi.css';
import '../../css/q/qesonrhoc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ldyya2-mi"/><path class="ldyya2-mi"/><path class="qesonrhoc"/></g>`,
		"fallback": "kineticons:handbag-duotone",
	});
}

export default Component;
