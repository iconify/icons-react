import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cx0e5abxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cx0e5abxn"/>`,
		"fallback": "qingicon:fire-simple",
	});
}

export default Component;
