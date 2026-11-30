import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lns__y3gw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lns__y3gw"/>`,
		"fallback": "kineticons:cross",
	});
}

export default Component;
