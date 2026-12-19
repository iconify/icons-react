import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i-gf2xoob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i-gf2xoob"/>`,
		"fallback": "qingicon:align-horiz-distribute-start",
	});
}

export default Component;
