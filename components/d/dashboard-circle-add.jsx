import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hgj9bpbaj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hgj9bpbaj"/>`,
		"fallback": "hugeicons:dashboard-circle-add",
	});
}

export default Component;
