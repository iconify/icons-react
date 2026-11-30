import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/slm57-63t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="slm57-63t"/>`,
		"fallback": "kineticons:mountain",
	});
}

export default Component;
