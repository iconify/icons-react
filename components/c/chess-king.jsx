import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ydtvu0rmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ydtvu0rmy"/>`,
		"fallback": "vadivam:chess-king",
	});
}

export default Component;
