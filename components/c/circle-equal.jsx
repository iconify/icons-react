import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/ru52b0sqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ru52b0sqe"/>`,
		"fallback": "qingicon:circle-equal",
	});
}

export default Component;
