import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wd5a00b5o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wd5a00b5o"/>`,
		"fallback": "kubai-line:square-dashed",
	});
}

export default Component;
