import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/og1e8fbxj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/erxlvub2b.css';
import '../../css/w/wbtw5huqz.css';
import '../../css/g/gcu9jprdw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="og1e8fbxj secondary"/><g class="dt0cm9dhy primary"><path class="erxlvub2b"/><path class="wbtw5huqz"/><path class="gcu9jprdw"/></g>`,
		"fallback": "iconaut:php-duo",
	});
}

export default Component;
