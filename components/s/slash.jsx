import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/smkn_l4lc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="smkn_l4lc"/>`,
		"fallback": "kineticons:slash",
	});
}

export default Component;
