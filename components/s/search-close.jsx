import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xy8cwcm8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xy8cwcm8v"/>`,
		"fallback": "qingicon:search-close",
	});
}

export default Component;
