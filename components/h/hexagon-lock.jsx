import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eg0sbp7np.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eg0sbp7np"/>`,
		"fallback": "qingicon:hexagon-lock",
	});
}

export default Component;
