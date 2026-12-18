import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yw46kabsy.css';
import '../../css/u/u2x69wb5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yw46kabsy"/><path class="u2x69wb5f"/>`,
		"fallback": "pikaicons:search-contrast",
	});
}

export default Component;
