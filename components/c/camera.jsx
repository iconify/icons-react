import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tc8qtkbsk.css';
import '../../css/n/nwxig0d_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tc8qtkbsk"/><path class="nwxig0d_y"/></g>`,
		"fallback": "vadivam:camera",
	});
}

export default Component;
