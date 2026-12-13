import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h1-zf7x0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h1-zf7x0i"/>`,
		"fallback": "tabler:saturn",
	});
}

export default Component;
