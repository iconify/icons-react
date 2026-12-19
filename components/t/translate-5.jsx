import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l5ki-q9aa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l5ki-q9aa"/>`,
		"fallback": "qingicon:translate-5",
	});
}

export default Component;
