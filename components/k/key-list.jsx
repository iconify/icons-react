import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k3sw6b33u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k3sw6b33u"/>`,
		"fallback": "qingicon:key-list",
	});
}

export default Component;
