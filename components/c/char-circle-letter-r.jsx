import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y-kvn-b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y-kvn-b8y"/>`,
		"fallback": "qingicon:char-circle-letter-r",
	});
}

export default Component;
