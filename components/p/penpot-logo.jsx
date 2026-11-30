import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pnm8zqd0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pnm8zqd0i"/>`,
		"fallback": "kineticons:penpot-logo",
	});
}

export default Component;
