import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cvtn8ydmh.css';
import '../../css/w/wqly6jl3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cvtn8ydmh"/><path class="wqly6jl3c"/>`,
		"fallback": "pikaicons:ufo-duo-solid",
	});
}

export default Component;
