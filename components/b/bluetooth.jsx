import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/liqo53nek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="liqo53nek"/>`,
		"fallback": "biskit:bluetooth",
	});
}

export default Component;
