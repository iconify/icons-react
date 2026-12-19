import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fcdth1b3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fcdth1b3b"/>`,
		"fallback": "qingicon:circle-chevron-triangle-left",
	});
}

export default Component;
