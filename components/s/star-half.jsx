import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n9bb0hbag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n9bb0hbag"/>`,
		"fallback": "qingicon:star-half",
	});
}

export default Component;
