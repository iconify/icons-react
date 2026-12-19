import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mp90ipiut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mp90ipiut"/>`,
		"fallback": "qingicon:circle-chevron-down-up",
	});
}

export default Component;
