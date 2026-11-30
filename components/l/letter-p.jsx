import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m4p1mdx4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m4p1mdx4a"/>`,
		"fallback": "kineticons:letter-p",
	});
}

export default Component;
