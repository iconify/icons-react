import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pw5x5hbij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pw5x5hbij"/>`,
		"fallback": "qingicon:diamond-minus",
	});
}

export default Component;
