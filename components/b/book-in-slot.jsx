import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fc177ob0g.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fc177ob0g"/>`,
		"fallback": "pinhead:book-in-slot",
	});
}

export default Component;
