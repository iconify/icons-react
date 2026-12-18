import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ybnobueqd.css';
import '../../css/i/inxptqqqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ybnobueqd"/><path clip-rule="evenodd" class="inxptqqqo"/>`,
		"fallback": "pikaicons:sidebar-menu-duo-solid",
	});
}

export default Component;
