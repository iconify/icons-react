import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iqssk6bjy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iqssk6bjy"/>`,
		"fallback": "qingicon:width-2",
	});
}

export default Component;
