import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nz-u_nbic.css';
import '../../css/j/jy5zycc2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nz-u_nbic"/><path class="jy5zycc2y"/>`,
		"fallback": "pikaicons:eye-off-duo-stroke",
	});
}

export default Component;
