import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rq5v09bkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rq5v09bkm"/>`,
		"fallback": "qingicon:border-right",
	});
}

export default Component;
