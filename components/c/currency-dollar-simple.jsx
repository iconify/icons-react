import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tazj1g0fu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tazj1g0fu"/>`,
		"fallback": "qingicon:currency-dollar-simple",
	});
}

export default Component;
