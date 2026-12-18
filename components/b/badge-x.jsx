import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmr-z5b2m.css';
import '../../css/m/m1cdyzb0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wmr-z5b2m"/><path class="m1cdyzb0s"/></g>`,
		"fallback": "kubai-line:badge-x",
	});
}

export default Component;
