import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qdm-t9qog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qdm-t9qog"/>`,
		"fallback": "qingicon:diamond-check",
	});
}

export default Component;
