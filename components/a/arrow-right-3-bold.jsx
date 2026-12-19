import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/omofmb5uf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="omofmb5uf"/>`,
		"fallback": "fmicon:arrow-right-3-bold",
	});
}

export default Component;
