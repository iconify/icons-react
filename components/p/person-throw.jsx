import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jnnrej33n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jnnrej33n"/>`,
		"fallback": "qingicon:person-throw",
	});
}

export default Component;
