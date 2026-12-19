import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uhc3ovbhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uhc3ovbhj"/>`,
		"fallback": "qingicon:file-shield-corner",
	});
}

export default Component;
