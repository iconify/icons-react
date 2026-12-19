import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kkcg5tbey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kkcg5tbey"/>`,
		"fallback": "qingicon:uikit-switch-off",
	});
}

export default Component;
