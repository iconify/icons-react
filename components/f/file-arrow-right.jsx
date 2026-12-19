import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xxco2fbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xxco2fbyo"/>`,
		"fallback": "qingicon:file-arrow-right",
	});
}

export default Component;
