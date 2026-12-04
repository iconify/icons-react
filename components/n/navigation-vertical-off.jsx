import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fx2_941br.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fx2_941br"/>`,
		"fallback": "lucide:navigation-vertical-off",
	});
}

export default Component;
