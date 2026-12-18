import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pc2swzbxe.css';
import '../../css/w/w30ggbbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pc2swzbxe"/><path class="w30ggbbew"/>`,
		"fallback": "pikaicons:paint-brush-duo-stroke",
	});
}

export default Component;
