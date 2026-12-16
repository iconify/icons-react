import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rxp8xdc-s.css';
import '../../css/x/xu5kl2buk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rxp8xdc-s"/><path class="xu5kl2buk"/></g>`,
		"fallback": "withicons-bauhaus:bed-single",
	});
}

export default Component;
