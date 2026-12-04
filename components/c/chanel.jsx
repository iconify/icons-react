import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bklm7n6on.css';

const viewBox = {"width":3000,"height":500.088};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bklm7n6on"/>`,
		"fallback": "thesvg-color:chanel",
	});
}

export default Component;
