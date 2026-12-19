import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u6pu2420d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u6pu2420d"/>`,
		"fallback": "qingicon:repeat-square",
	});
}

export default Component;
