import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mfk1tj91g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mfk1tj91g"/>`,
		"fallback": "fmicon:path-square-bold",
	});
}

export default Component;
