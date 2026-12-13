import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f_0x38b4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f_0x38b4t primary"/>`,
		"fallback": "iconaut:jira-duotone",
	});
}

export default Component;
