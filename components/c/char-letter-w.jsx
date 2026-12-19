import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdwu7sbxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdwu7sbxx"/>`,
		"fallback": "qingicon:char-letter-w",
	});
}

export default Component;
