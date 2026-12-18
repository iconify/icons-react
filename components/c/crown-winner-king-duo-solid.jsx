import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zheo48bbw.css';
import '../../css/w/w0ls_nbuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zheo48bbw"/><path class="w0ls_nbuy"/>`,
		"fallback": "pikaicons:crown-winner-king-duo-solid",
	});
}

export default Component;
