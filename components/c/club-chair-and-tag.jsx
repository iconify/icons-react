import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w0lly475u.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w0lly475u"/>`,
		"fallback": "pinhead:club-chair-and-tag",
	});
}

export default Component;
