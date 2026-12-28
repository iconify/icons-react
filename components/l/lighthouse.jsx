import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oy5-bnb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oy5-bnb4b"/>`,
		"fallback": "vadivam:lighthouse",
	});
}

export default Component;
