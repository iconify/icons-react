import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/awuaw4v9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="awuaw4v9e primary"/>`,
		"fallback": "iconaut:grok-build-duotone",
	});
}

export default Component;
