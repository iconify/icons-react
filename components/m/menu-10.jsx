import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vj1cjab0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vj1cjab0o"/>`,
		"fallback": "qingicon:menu-10",
	});
}

export default Component;
