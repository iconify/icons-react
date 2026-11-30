import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jsd-a7ldn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jsd-a7ldn"/>`,
		"fallback": "kineticons:github-actions-logo",
	});
}

export default Component;
