import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f2ijlc1sp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f2ijlc1sp"/>`,
		"fallback": "qingicon:computer-chart",
	});
}

export default Component;
