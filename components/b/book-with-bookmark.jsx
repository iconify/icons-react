import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr-9w8aup.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zr-9w8aup"/>`,
		"fallback": "pinhead:book-with-bookmark",
	});
}

export default Component;
