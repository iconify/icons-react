import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mnb0d3ibc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mnb0d3ibc"/>`,
		"fallback": "kineticons:verdaccio-logo",
	});
}

export default Component;
