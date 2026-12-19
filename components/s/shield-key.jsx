import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iwn5836wb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iwn5836wb"/>`,
		"fallback": "qingicon:shield-key",
	});
}

export default Component;
