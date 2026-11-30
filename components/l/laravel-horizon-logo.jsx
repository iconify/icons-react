import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a_i9n_6hl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a_i9n_6hl"/>`,
		"fallback": "kineticons:laravel-horizon-logo",
	});
}

export default Component;
