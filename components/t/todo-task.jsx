import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dvi5z8buj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dvi5z8buj"/>`,
		"fallback": "qingicon:todo-task",
	});
}

export default Component;
