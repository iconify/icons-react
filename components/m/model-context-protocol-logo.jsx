import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xh8-tob_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xh8-tob_s"/>`,
		"fallback": "kineticons:model-context-protocol-logo",
	});
}

export default Component;
