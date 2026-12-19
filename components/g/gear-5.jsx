import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/htwl5bbfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="htwl5bbfz"/>`,
		"fallback": "qingicon:gear-5",
	});
}

export default Component;
