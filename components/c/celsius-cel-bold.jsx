import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rltj6ebhv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rltj6ebhv"/>`,
		"fallback": "fmicon:celsius-cel-bold",
	});
}

export default Component;
