import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iyt_v3bxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iyt_v3bxj"/>`,
		"fallback": "qingicon:arrow-right-left",
	});
}

export default Component;
