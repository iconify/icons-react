import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ki5v5ebgw.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ki5v5ebgw"/>`,
		"fallback": "pinhead:book-with-cover-text-in-slot",
	});
}

export default Component;
