import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fu6c2_kxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fu6c2_kxr"/>`,
		"fallback": "qingicon:computer",
	});
}

export default Component;
