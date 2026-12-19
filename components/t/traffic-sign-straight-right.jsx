import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f02_04n_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f02_04n_p"/>`,
		"fallback": "qingicon:traffic-sign-straight-right",
	});
}

export default Component;
