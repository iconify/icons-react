import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cx5f05p8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cx5f05p8y"/>`,
		"fallback": "qingicon:earth-4",
	});
}

export default Component;
