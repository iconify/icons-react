import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h8230abga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h8230abga"/>`,
		"fallback": "qingicon:sun-7",
	});
}

export default Component;
