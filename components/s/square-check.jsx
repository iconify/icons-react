import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a0q2hsb6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a0q2hsb6j"/>`,
		"fallback": "qingicon:square-check",
	});
}

export default Component;
