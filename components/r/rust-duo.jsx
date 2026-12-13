import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tjbfzi-bc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nnqf65blg.css';
import '../../css/i/ijvubw0vs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary tjbfzi-bc"/><g class="dt0cm9dhy primary"><path class="nnqf65blg"/><path class="ijvubw0vs"/></g>`,
		"fallback": "iconaut:rust-duo",
	});
}

export default Component;
