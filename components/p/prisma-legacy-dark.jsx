import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f16bk7bqf.css';

const viewBox = {"width":256,"height":310};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f16bk7bqf"/>`,
		"fallback": "thesvg-color:prisma-legacy-dark",
	});
}

export default Component;
