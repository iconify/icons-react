import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h-5u9026m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h-5u9026m"/>`,
		"fallback": "biskit:direction-right",
	});
}

export default Component;
