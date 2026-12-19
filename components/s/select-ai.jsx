import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lc75f9epf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lc75f9epf"/>`,
		"fallback": "qingicon:select-ai",
	});
}

export default Component;
