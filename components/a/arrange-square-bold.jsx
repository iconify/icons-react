import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qua5gb8sd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qua5gb8sd"/>`,
		"fallback": "fmicon:arrange-square-bold",
	});
}

export default Component;
