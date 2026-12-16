import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uh4sp52al.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uh4sp52al"/>`,
		"fallback": "cbi:vac-mop",
	});
}

export default Component;
