import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tku1ztb-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tku1ztb-r"/>`,
		"fallback": "qingicon:align-vert-distribute-end",
	});
}

export default Component;
