import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ek0iome9j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ek0iome9j"/>`,
		"fallback": "qingicon:sun-5",
	});
}

export default Component;
