import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vu3eccb6r.css';
import '../../css/v/vjla7s_ce.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vu3eccb6r"/><path class="vjla7s_ce"/><path class="jhvqjybjh"/></g>`,
		"fallback": "kubai-line:book-x",
	});
}

export default Component;
