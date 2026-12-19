import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxgfr_ylo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxgfr_ylo"/>`,
		"fallback": "qingicon:square-align-vert-tc",
	});
}

export default Component;
