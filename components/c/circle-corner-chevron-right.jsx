import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lta8b5y_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lta8b5y_f"/>`,
		"fallback": "qingicon:circle-corner-chevron-right",
	});
}

export default Component;
