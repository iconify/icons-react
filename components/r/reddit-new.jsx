import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wj_dyvyed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wj_dyvyed"/>`,
		"fallback": "pikaicons:reddit-new",
	});
}

export default Component;
