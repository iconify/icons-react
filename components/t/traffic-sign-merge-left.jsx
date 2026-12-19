import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lx8-iv8po.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lx8-iv8po"/>`,
		"fallback": "qingicon:traffic-sign-merge-left",
	});
}

export default Component;
