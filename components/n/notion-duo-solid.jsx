import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/osi_k__za.css';
import '../../css/h/h9be41bds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="osi_k__za"/><path class="h9be41bds"/>`,
		"fallback": "pikaicons:notion-duo-solid",
	});
}

export default Component;
