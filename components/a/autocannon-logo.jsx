import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/drwza_b_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="drwza_b_g"/>`,
		"fallback": "kineticons:autocannon-logo",
	});
}

export default Component;
