import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nyt5h3x7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nyt5h3x7x"/>`,
		"fallback": "qingicon:shield-swap",
	});
}

export default Component;
