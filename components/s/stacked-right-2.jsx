import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e2jz72p7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e2jz72p7h"/>`,
		"fallback": "qingicon:stacked-right-2",
	});
}

export default Component;
