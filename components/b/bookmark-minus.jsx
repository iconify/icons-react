import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xvo-cmpyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xvo-cmpyq"/>`,
		"fallback": "qingicon:bookmark-minus",
	});
}

export default Component;
