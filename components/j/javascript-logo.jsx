import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sp1yez6of.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sp1yez6of"/>`,
		"fallback": "kineticons:javascript-logo",
	});
}

export default Component;
