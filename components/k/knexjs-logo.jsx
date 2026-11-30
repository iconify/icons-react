import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/itzb39b9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="itzb39b9p"/>`,
		"fallback": "kineticons:knexjs-logo",
	});
}

export default Component;
