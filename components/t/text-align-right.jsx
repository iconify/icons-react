import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqy1mf1uy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqy1mf1uy"/>`,
		"fallback": "qingicon:text-align-right",
	});
}

export default Component;
