import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ywul_b1ub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary ywul_b1ub"/>`,
		"fallback": "iconaut:php-duotone",
	});
}

export default Component;
