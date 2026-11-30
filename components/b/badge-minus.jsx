import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gtua5xbxh.css';
import '../../css/r/rgvfgkq4g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gtua5xbxh"/><path class="rgvfgkq4g"/></g>`,
		"fallback": "kubai-line:badge-minus",
	});
}

export default Component;
