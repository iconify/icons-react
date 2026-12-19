import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zdwe2kb1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zdwe2kb1f"/>`,
		"fallback": "qingicon:router-modem-2",
	});
}

export default Component;
