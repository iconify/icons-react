import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vrmxs7bzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vrmxs7bzz"/>`,
		"fallback": "iconaut:list-filter-plus-solid",
	});
}

export default Component;
