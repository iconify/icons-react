import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z5zundz0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z5zundz0g"/>`,
		"fallback": "qingicon:square-circle-diagonal-line",
	});
}

export default Component;
