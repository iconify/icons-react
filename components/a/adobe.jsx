import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k09cusb2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k09cusb2r"/>`,
		"fallback": "reicon:adobe",
	});
}

export default Component;
