import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k45x74boc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k45x74boc"/>`,
		"fallback": "qingicon:apps-ai",
	});
}

export default Component;
