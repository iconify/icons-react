import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ucbs5hb6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ucbs5hb6j"/>`,
		"fallback": "qingicon:data-warehouse",
	});
}

export default Component;
