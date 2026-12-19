import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tppy-3ech.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tppy-3ech"/>`,
		"fallback": "qingicon:trademark",
	});
}

export default Component;
