import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gy-wu1bcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gy-wu1bcd"/>`,
		"fallback": "kineticons:pine-script-logo",
	});
}

export default Component;
