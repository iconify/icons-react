import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/txn67_tai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="txn67_tai"/>`,
		"fallback": "kineticons:rollupjs-logo",
	});
}

export default Component;
