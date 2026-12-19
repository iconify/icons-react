import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yqbd6x1qe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yqbd6x1qe"/>`,
		"fallback": "qingicon:layout-panel-left-2",
	});
}

export default Component;
