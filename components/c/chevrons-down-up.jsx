import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/up01_ibel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="up01_ibel"/>`,
		"fallback": "meteor-icons:chevrons-down-up",
	});
}

export default Component;
