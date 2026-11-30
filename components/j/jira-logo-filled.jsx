import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rob046bnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rob046bnx"/>`,
		"fallback": "kineticons:jira-logo-filled",
	});
}

export default Component;
