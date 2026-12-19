import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wzpza3bva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wzpza3bva"/>`,
		"fallback": "qingicon:line-point-triangle-right",
	});
}

export default Component;
