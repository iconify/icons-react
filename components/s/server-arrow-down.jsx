import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cpg1m2bwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cpg1m2bwx"/>`,
		"fallback": "qingicon:server-arrow-down",
	});
}

export default Component;
