import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lfny_evcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lfny_evcn"/>`,
		"fallback": "simple-icons:openvsx",
	});
}

export default Component;
