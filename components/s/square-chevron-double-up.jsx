import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zbe7fiy0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zbe7fiy0n"/>`,
		"fallback": "qingicon:square-chevron-double-up",
	});
}

export default Component;
