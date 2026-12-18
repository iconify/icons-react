import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dczlkoj7u.css';
import '../../css/g/g5ctusbfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dczlkoj7u"/><path class="g5ctusbfz"/></g>`,
		"fallback": "kubai-line:flag-triangle",
	});
}

export default Component;
