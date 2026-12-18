import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gew-8acxd.css';
import '../../css/n/nnnkcxulh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gew-8acxd"/><path class="nnnkcxulh"/>`,
		"fallback": "pikaicons:minus-square-contrast",
	});
}

export default Component;
