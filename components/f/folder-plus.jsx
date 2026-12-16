import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w28ixlmsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w28ixlmsr"/>`,
		"fallback": "meteor-icons:folder-plus",
	});
}

export default Component;
