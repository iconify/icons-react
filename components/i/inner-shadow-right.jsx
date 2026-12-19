import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3fsovbai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u3fsovbai"/>`,
		"fallback": "qingicon:inner-shadow-right",
	});
}

export default Component;
