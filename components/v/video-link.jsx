import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w159-wbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w159-wbsl"/>`,
		"fallback": "nodo:video-link",
	});
}

export default Component;
