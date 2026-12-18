import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvtu8brcf.css';
import '../../css/z/zvpy_2h-p.css';
import '../../css/y/yayr2ec3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvtu8brcf"/><path class="zvpy_2h-p"/><path class="yayr2ec3x"/>`,
		"fallback": "pikaicons:bot-duo-solid",
	});
}

export default Component;
