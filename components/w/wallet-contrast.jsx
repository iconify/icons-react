import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lusm7j3qs.css';
import '../../css/r/rnk73bcbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lusm7j3qs"/><path class="rnk73bcbo"/>`,
		"fallback": "pikaicons:wallet-contrast",
	});
}

export default Component;
