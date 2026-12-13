import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nci23-b_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nci23-b_x primary"/>`,
		"fallback": "iconaut:openai-duotone",
	});
}

export default Component;
