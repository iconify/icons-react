import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n91a9u-jk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n91a9u-jk"/>`,
		"fallback": "pikaicons:eye-off",
	});
}

export default Component;
