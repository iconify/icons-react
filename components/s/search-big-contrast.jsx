import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/agcsi-bjr.css';
import '../../css/v/v34c7nyie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="agcsi-bjr"/><path class="v34c7nyie"/>`,
		"fallback": "pikaicons:search-big-contrast",
	});
}

export default Component;
