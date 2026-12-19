import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fnhk-wb2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fnhk-wb2f"/>`,
		"fallback": "qingicon:chevron-double-down-right",
	});
}

export default Component;
