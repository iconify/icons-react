import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bvw0tpa2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bvw0tpa2g"/>`,
		"fallback": "kineticons:railway-logo-filled",
	});
}

export default Component;
