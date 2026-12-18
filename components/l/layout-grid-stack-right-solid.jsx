import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/juus4dbtp.css';
import '../../css/l/lcwmnjbqk.css';
import '../../css/b/b34vusbjx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="juus4dbtp"/><path class="lcwmnjbqk"/><path class="b34vusbjx"/>`,
		"fallback": "pikaicons:layout-grid-stack-right-solid",
	});
}

export default Component;
