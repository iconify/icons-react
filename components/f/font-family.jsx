import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gjt6qj6fv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gjt6qj6fv"/>`,
		"fallback": "qingicon:font-family",
	});
}

export default Component;
