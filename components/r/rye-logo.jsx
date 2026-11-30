import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/afhg0nitl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="afhg0nitl"/>`,
		"fallback": "kineticons:rye-logo",
	});
}

export default Component;
