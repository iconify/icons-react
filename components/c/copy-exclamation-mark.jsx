import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y51dk88xt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y51dk88xt"/>`,
		"fallback": "qingicon:copy-exclamation-mark",
	});
}

export default Component;
