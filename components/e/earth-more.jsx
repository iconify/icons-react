import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p_frueb7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p_frueb7l"/>`,
		"fallback": "qingicon:earth-more",
	});
}

export default Component;
