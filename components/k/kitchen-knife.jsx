import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/recbemb3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="recbemb3t"/>`,
		"fallback": "nodo:kitchen-knife",
	});
}

export default Component;
