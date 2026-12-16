import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v1c7jp0jy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v1c7jp0jy"/>`,
		"fallback": "withicons:arrow-big-right",
	});
}

export default Component;
