import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mdbw2slnr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mdbw2slnr"/>`,
		"fallback": "qingicon:char-plus-l",
	});
}

export default Component;
