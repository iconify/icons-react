import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/taua68d7m.css';
import '../../css/k/ks8pwvg1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="taua68d7m"/><path class="ks8pwvg1v"/></g>`,
		"fallback": "withicons-bauhaus:text-quote",
	});
}

export default Component;
