import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l6s8xrbla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l6s8xrbla"/>`,
		"fallback": "kineticons:react-router-logo",
	});
}

export default Component;
