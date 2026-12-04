import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mebj1jqgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mebj1jqgj"/>`,
		"fallback": "cbi:co2",
	});
}

export default Component;
