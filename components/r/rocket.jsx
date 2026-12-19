import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q0q6hbc8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q0q6hbc8g"/>`,
		"fallback": "qingicon:rocket",
	});
}

export default Component;
