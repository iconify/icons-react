import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kh2gyu8-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kh2gyu8-q"/>`,
		"fallback": "fmicon:format-square-bold",
	});
}

export default Component;
