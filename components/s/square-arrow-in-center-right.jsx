import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nnysqobex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nnysqobex"/>`,
		"fallback": "qingicon:square-arrow-in-center-right",
	});
}

export default Component;
