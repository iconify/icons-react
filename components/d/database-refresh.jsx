import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rz-0_8zyd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rz-0_8zyd"/>`,
		"fallback": "qingicon:database-refresh",
	});
}

export default Component;
