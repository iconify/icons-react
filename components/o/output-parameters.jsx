import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r8--a64sa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r8--a64sa"/>`,
		"fallback": "qingicon:output-parameters",
	});
}

export default Component;
