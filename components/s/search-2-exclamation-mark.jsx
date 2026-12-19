import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oa9l99b4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oa9l99b4s"/>`,
		"fallback": "qingicon:search-2-exclamation-mark",
	});
}

export default Component;
