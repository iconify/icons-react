import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uqb0-tlrd.css';
import '../../css/x/x8gfh8bsy.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uqb0-tlrd"/><path class="x8gfh8bsy"/>`,
		"fallback": "selfhst:safebucket-dark",
	});
}

export default Component;
