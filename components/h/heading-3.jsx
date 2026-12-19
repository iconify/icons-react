import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dfnz-3bxb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dfnz-3bxb"/>`,
		"fallback": "qingicon:heading-3",
	});
}

export default Component;
