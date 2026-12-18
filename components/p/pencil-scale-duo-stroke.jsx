import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ylli5r-qj.css';
import '../../css/a/akqkebvvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ylli5r-qj"/><path class="akqkebvvw"/>`,
		"fallback": "pikaicons:pencil-scale-duo-stroke",
	});
}

export default Component;
