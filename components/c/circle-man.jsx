import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nilv1euav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nilv1euav"/>`,
		"fallback": "qingicon:circle-man",
	});
}

export default Component;
