import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xzk6tab2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xzk6tab2y"/>`,
		"fallback": "qingicon:circle-double-diagonal-lines",
	});
}

export default Component;
