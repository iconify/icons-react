import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/egw6owh4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="egw6owh4q"/>`,
		"fallback": "pikaicons:delete-dustbin-01-solid",
	});
}

export default Component;
