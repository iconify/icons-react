import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kekkojbqs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kekkojbqs"/>`,
		"fallback": "qingicon:layout-3-rows",
	});
}

export default Component;
