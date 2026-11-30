import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yqdud5m_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yqdud5m_f"/>`,
		"fallback": "kineticons:roadmapsh-logo",
	});
}

export default Component;
