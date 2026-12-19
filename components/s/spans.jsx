import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_fvn5qxz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_fvn5qxz"/>`,
		"fallback": "qingicon:spans",
	});
}

export default Component;
