import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kjbejob0g.css';
import '../../css/d/dna3o7uak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kjbejob0g"/><path class="dna3o7uak"/>`,
		"fallback": "pikaicons:chevron-down-contrast",
	});
}

export default Component;
