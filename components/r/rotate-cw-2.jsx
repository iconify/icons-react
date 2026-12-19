import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/toxi_cqzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="toxi_cqzm"/>`,
		"fallback": "qingicon:rotate-cw-2",
	});
}

export default Component;
