import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p__0vku7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p__0vku7k"/>`,
		"fallback": "qingicon:flag",
	});
}

export default Component;
