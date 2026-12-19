import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jl59e1bdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jl59e1bdw"/>`,
		"fallback": "qingicon:char-plus-s",
	});
}

export default Component;
