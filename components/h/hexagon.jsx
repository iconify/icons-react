import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p2kdyql9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p2kdyql9o"/>`,
		"fallback": "kineticons:hexagon",
	});
}

export default Component;
