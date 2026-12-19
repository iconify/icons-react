import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fkmb8ybcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fkmb8ybcw"/>`,
		"fallback": "qingicon:phone-pause",
	});
}

export default Component;
