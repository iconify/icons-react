import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wnfzkwhyt.css';
import '../../css/j/jb-1dsv2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wnfzkwhyt"/><path class="jb-1dsv2h"/>`,
		"fallback": "pikaicons:trophy-duo-solid",
	});
}

export default Component;
