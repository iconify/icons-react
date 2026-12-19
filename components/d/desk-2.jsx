import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xf9rryb_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xf9rryb_k"/>`,
		"fallback": "qingicon:desk-2",
	});
}

export default Component;
