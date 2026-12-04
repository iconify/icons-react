import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yi5u0kb5v.css';

const viewBox = {"width":210,"height":210};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yi5u0kb5v"/>`,
		"fallback": "thesvg-color:depot-light",
	});
}

export default Component;
