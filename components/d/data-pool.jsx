import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p21h2ngwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p21h2ngwg"/>`,
		"fallback": "qingicon:data-pool",
	});
}

export default Component;
