import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vxqu4bb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vxqu4bb7c"/>`,
		"fallback": "qingicon:menu-4",
	});
}

export default Component;
