import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bjc63sbbc.css';
import '../../css/f/fw1grebac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bjc63sbbc"/><path class="fw1grebac"/>`,
		"fallback": "pikaicons:user-solid",
	});
}

export default Component;
