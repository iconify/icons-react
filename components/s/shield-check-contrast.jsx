import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lo62dmb_o.css';
import '../../css/v/vxfk40brn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lo62dmb_o"/><path class="vxfk40brn"/>`,
		"fallback": "pikaicons:shield-check-contrast",
	});
}

export default Component;
