import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z72cc9bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z72cc9bif"/>`,
		"fallback": "qingicon:circle-chevron-right",
	});
}

export default Component;
