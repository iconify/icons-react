import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x7dz9nbob.css';
import '../../css/s/sbro9rg_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x7dz9nbob"/><path class="sbro9rg_y"/></g>`,
		"fallback": "lucide:bug-play",
	});
}

export default Component;
