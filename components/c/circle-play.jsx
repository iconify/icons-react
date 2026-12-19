import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ftzlthb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ftzlthb6w"/>`,
		"fallback": "qingicon:circle-play",
	});
}

export default Component;
