import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sg51kl-zz.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pzji0ibkx.css';
import '../../css/c/c3v2v8xks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary sg51kl-zz"/><g class="dt0cm9dhy primary"><path class="pzji0ibkx"/><path class="c3v2v8xks"/></g>`,
		"fallback": "iconaut:opera-duo",
	});
}

export default Component;
