import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/io2pwb7jq.css';
import '../../css/j/j1d1-mbgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="io2pwb7jq"/><path class="j1d1-mbgk"/>`,
		"fallback": "pikaicons:search-duo-stroke",
	});
}

export default Component;
