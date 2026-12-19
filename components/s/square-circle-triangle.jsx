import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yn_m33bzd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yn_m33bzd"/>`,
		"fallback": "qingicon:square-circle-triangle",
	});
}

export default Component;
