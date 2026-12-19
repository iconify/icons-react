import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5gc40bbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5gc40bbl"/>`,
		"fallback": "qingicon:search-plus",
	});
}

export default Component;
