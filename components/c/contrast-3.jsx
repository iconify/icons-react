import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pm_b8sbpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pm_b8sbpz"/>`,
		"fallback": "qingicon:contrast-3",
	});
}

export default Component;
