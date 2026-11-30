import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exy4zub9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="exy4zub9v"/>`,
		"fallback": "kineticons:dependabot-logo",
	});
}

export default Component;
