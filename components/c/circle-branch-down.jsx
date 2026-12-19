import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gwe32d0rb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gwe32d0rb"/>`,
		"fallback": "qingicon:circle-branch-down",
	});
}

export default Component;
