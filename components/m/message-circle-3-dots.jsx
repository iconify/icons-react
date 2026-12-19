import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hkqtzccth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hkqtzccth"/>`,
		"fallback": "qingicon:message-circle-3-dots",
	});
}

export default Component;
