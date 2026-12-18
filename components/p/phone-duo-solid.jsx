import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d7c-z6_6e.css';
import '../../css/e/eivnb-q9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d7c-z6_6e"/><path class="eivnb-q9n"/>`,
		"fallback": "pikaicons:phone-duo-solid",
	});
}

export default Component;
