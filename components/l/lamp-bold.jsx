import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jl01y6g4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jl01y6g4h"/>`,
		"fallback": "fmicon:lamp-bold",
	});
}

export default Component;
