import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oa6i6mbag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oa6i6mbag"/>`,
		"fallback": "kineticons:lazarus-logo",
	});
}

export default Component;
