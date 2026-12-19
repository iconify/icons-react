import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lvn_44wqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lvn_44wqo"/>`,
		"fallback": "qingicon:arrow-right-line-s",
	});
}

export default Component;
