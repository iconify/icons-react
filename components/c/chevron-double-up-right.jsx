import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gn0_3xpww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gn0_3xpww"/>`,
		"fallback": "qingicon:chevron-double-up-right",
	});
}

export default Component;
