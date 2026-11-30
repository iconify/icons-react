import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/axl_mlb-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="axl_mlb-o"/>`,
		"fallback": "kineticons:yarn-logo-filled",
	});
}

export default Component;
