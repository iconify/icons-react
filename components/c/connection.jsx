import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xovj4q3oa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xovj4q3oa"/>`,
		"fallback": "nodo:connection",
	});
}

export default Component;
