import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q6o2_lyxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="primary q6o2_lyxj"/>`,
		"fallback": "iconaut:git-branch-off-duotone",
	});
}

export default Component;
