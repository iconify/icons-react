import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mcr4ahb5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mcr4ahb5h"/>`,
		"fallback": "qingicon:search-2-question",
	});
}

export default Component;
