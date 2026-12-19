import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j71bxd_qu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j71bxd_qu"/>`,
		"fallback": "qingicon:circle-dashed-dots-circle",
	});
}

export default Component;
