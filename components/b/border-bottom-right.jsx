import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pqc-y_nxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pqc-y_nxr"/>`,
		"fallback": "qingicon:border-bottom-right",
	});
}

export default Component;
