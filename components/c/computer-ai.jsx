import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yztkj5b_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yztkj5b_q"/>`,
		"fallback": "qingicon:computer-ai",
	});
}

export default Component;
