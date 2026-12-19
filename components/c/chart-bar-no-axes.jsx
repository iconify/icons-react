import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uxm74urcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uxm74urcl"/>`,
		"fallback": "qingicon:chart-bar-no-axes",
	});
}

export default Component;
