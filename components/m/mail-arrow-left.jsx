import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mlwcibaod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mlwcibaod"/>`,
		"fallback": "qingicon:mail-arrow-left",
	});
}

export default Component;
