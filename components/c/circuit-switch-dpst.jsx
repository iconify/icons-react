import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l89fhb-ce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l89fhb-ce"/>`,
		"fallback": "tabler:circuit-switch-dpst",
	});
}

export default Component;
