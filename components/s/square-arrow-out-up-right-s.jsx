import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g52r--bfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g52r--bfm"/>`,
		"fallback": "qingicon:square-arrow-out-up-right-s",
	});
}

export default Component;
