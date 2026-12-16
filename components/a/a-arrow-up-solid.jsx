import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ox5wm2jij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ox5wm2jij"/>`,
		"fallback": "withicons:a-arrow-up-solid",
	});
}

export default Component;
