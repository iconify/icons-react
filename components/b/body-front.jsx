import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cee7avbwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cee7avbwy"/>`,
		"fallback": "qingicon:body-front",
	});
}

export default Component;
