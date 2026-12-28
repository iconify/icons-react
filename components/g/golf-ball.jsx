import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kd6cc9ejs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kd6cc9ejs"/>`,
		"fallback": "vadivam:golf-ball",
	});
}

export default Component;
