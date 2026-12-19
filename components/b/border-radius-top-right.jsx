import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zid_c0b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zid_c0b3q"/>`,
		"fallback": "qingicon:border-radius-top-right",
	});
}

export default Component;
