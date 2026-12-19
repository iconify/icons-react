import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j38m0-5ct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j38m0-5ct"/>`,
		"fallback": "qingicon:emoji-angry",
	});
}

export default Component;
