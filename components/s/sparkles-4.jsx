import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qfmvy7x1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qfmvy7x1q"/>`,
		"fallback": "qingicon:sparkles-4",
	});
}

export default Component;
