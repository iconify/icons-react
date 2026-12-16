import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/il7wgu_pw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="il7wgu_pw"/>`,
		"fallback": "iconaut:contrast-auto-solid",
	});
}

export default Component;
