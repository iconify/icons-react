import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b5j2pikgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b5j2pikgm"/>`,
		"fallback": "kineticons:adonisjs-logo",
	});
}

export default Component;
