import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/ja5bwvb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ja5bwvb9g"/>`,
		"fallback": "kineticons:ubuntu-logo",
	});
}

export default Component;
