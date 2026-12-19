import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t10_cr89y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t10_cr89y"/>`,
		"fallback": "qingicon:char-circle-number-2",
	});
}

export default Component;
