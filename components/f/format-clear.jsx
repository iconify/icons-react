import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fb812-szy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fb812-szy"/>`,
		"fallback": "qingicon:format-clear",
	});
}

export default Component;
