import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lee01gx0j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lee01gx0j"/>`,
		"fallback": "qingicon:id-card",
	});
}

export default Component;
