import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bb5c0kb5a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bb5c0kb5a"/>`,
		"fallback": "kineticons:bone",
	});
}

export default Component;
