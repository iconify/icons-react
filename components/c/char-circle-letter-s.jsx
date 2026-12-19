import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iiw5l9-3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iiw5l9-3y"/>`,
		"fallback": "qingicon:char-circle-letter-s",
	});
}

export default Component;
