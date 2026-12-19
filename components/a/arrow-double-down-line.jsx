import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bjg7bpk1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bjg7bpk1g"/>`,
		"fallback": "qingicon:arrow-double-down-line",
	});
}

export default Component;
