import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jjm0p9kjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jjm0p9kjq"/>`,
		"fallback": "qingicon:beaker",
	});
}

export default Component;
