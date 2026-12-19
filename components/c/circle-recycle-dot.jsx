import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wg3l2ng2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wg3l2ng2h"/>`,
		"fallback": "qingicon:circle-recycle-dot",
	});
}

export default Component;
