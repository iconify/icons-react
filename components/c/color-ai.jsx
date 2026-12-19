import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iz84v7i7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iz84v7i7u"/>`,
		"fallback": "qingicon:color-ai",
	});
}

export default Component;
