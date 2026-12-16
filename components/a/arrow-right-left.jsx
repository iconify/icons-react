import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/aj8cpgb9p.css';
import '../../css/i/iczcld59m.css';
import '../../css/n/nxqd5ac_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="aj8cpgb9p"/><path class="iczcld59m"/><path class="nxqd5ac_w"/></g>`,
		"fallback": "withicons-bauhaus:arrow-right-left",
	});
}

export default Component;
