import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ezsfp57ic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ezsfp57ic"/>`,
		"fallback": "meteor-icons:refresh",
	});
}

export default Component;
