import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jifs1488a.css';
import '../../css/x/xxj9dubcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="jifs1488a"/><path class="xxj9dubcb"/></g>`,
		"fallback": "withicons-retro:scan-qr-code",
	});
}

export default Component;
