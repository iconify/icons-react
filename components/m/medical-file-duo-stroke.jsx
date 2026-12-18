import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xr9s8gbag.css';
import '../../css/y/yiww8n5na.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xr9s8gbag"/><path class="yiww8n5na"/>`,
		"fallback": "pikaicons:medical-file-duo-stroke",
	});
}

export default Component;
