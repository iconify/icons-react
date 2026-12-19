import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xmbzm4bdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xmbzm4bdv"/>`,
		"fallback": "qingicon:pose-estimation",
	});
}

export default Component;
