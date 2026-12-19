import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hiuz1rb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hiuz1rb0o"/>`,
		"fallback": "qingicon:window-lock",
	});
}

export default Component;
