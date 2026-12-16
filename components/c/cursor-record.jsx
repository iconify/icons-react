import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/da-ioybja.css';
import '../../css/i/iu1v0tp5j.css';
import '../../css/w/w4u7vsb6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="da-ioybja"/><path class="iu1v0tp5j"/><path class="w4u7vsb6u"/></g>`,
		"fallback": "iconaut:cursor-record",
	});
}

export default Component;
