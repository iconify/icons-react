import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/an7-r8bdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="an7-r8bdy"/>`,
		"fallback": "iconaut:gemini-solid",
	});
}

export default Component;
