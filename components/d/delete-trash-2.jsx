import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m472ki92w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m472ki92w"/>`,
		"fallback": "qingicon:delete-trash-2",
	});
}

export default Component;
