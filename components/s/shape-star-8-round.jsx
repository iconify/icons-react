import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cukp5lbch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cukp5lbch"/>`,
		"fallback": "qingicon:shape-star-8-round",
	});
}

export default Component;
