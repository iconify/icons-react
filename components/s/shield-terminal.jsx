import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ex3qbzb1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ex3qbzb1a"/>`,
		"fallback": "qingicon:shield-terminal",
	});
}

export default Component;
