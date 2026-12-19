import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u2o7_maof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u2o7_maof"/>`,
		"fallback": "qingicon:circle-corner-chevron-up-down",
	});
}

export default Component;
