import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ots-o6fqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ots-o6fqn"/>`,
		"fallback": "pikaicons:chevron-right-solid",
	});
}

export default Component;
