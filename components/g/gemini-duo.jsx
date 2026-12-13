import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bx5z86b6r.css';
import '../../css/y/ykzzwh-ac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bx5z86b6r secondary"/><path class="primary ykzzwh-ac"/>`,
		"fallback": "iconaut:gemini-duo",
	});
}

export default Component;
