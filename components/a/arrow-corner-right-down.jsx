import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g4w2cbbem.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g4w2cbbem"/>`,
		"fallback": "qingicon:arrow-corner-right-down",
	});
}

export default Component;
