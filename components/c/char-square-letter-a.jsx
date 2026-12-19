import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nom6dobeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nom6dobeo"/>`,
		"fallback": "qingicon:char-square-letter-a",
	});
}

export default Component;
