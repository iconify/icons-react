import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jjdq9w-gt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jjdq9w-gt"/>`,
		"fallback": "meteor-icons:wind",
	});
}

export default Component;
