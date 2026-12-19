import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ojg-ze82m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ojg-ze82m"/>`,
		"fallback": "qingicon:circle-euro",
	});
}

export default Component;
