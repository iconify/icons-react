import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/id6csu7vu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="id6csu7vu"/>`,
		"fallback": "qingicon:lock-round-dot-open",
	});
}

export default Component;
