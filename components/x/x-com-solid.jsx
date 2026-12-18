import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d9rz0d85w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d9rz0d85w"/>`,
		"fallback": "pikaicons:x-com-solid",
	});
}

export default Component;
