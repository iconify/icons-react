import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfwxm2obg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfwxm2obg"/>`,
		"fallback": "iconaut:list-pen-solid",
	});
}

export default Component;
