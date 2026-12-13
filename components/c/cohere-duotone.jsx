import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bl32ilbgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bl32ilbgq primary"/>`,
		"fallback": "iconaut:cohere-duotone",
	});
}

export default Component;
