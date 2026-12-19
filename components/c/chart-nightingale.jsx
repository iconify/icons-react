import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/whikf88pr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="whikf88pr"/>`,
		"fallback": "qingicon:chart-nightingale",
	});
}

export default Component;
