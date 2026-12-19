import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q9q2k9buh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q9q2k9buh"/>`,
		"fallback": "qingicon:circle-corner-chevron-left-right",
	});
}

export default Component;
