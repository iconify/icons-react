import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x_4y4db-u.css';
import '../../css/u/u1ericbvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x_4y4db-u"/><path class="u1ericbvf"/></g>`,
		"fallback": "kubai-line:nail-polish",
	});
}

export default Component;
