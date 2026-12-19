import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ka_5bhg9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ka_5bhg9b"/>`,
		"fallback": "qingicon:bookmark-off",
	});
}

export default Component;
