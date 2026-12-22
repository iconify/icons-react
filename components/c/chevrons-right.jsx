import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gvvl_acsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gvvl_acsn"/>`,
		"fallback": "struq:chevrons-right",
	});
}

export default Component;
