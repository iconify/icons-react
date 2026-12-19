import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hmga3l1ow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hmga3l1ow"/>`,
		"fallback": "fmicon:trush-square-bold",
	});
}

export default Component;
