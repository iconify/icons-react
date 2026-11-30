import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ds_uahb-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ds_uahb-o"/>`,
		"fallback": "kineticons:command",
	});
}

export default Component;
