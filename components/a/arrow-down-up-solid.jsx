import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cxcn1v02r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cxcn1v02r"/>`,
		"fallback": "withicons:arrow-down-up-solid",
	});
}

export default Component;
