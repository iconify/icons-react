import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv53um5lf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sv53um5lf"/>`,
		"fallback": "qingicon:star-off",
	});
}

export default Component;
