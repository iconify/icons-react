import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w0ls_nbuy.css';
import '../../css/n/nk3d5pbux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w0ls_nbuy"/><path class="nk3d5pbux"/>`,
		"fallback": "pikaicons:crown-winner-king-solid",
	});
}

export default Component;
