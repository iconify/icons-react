import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g83v6qa_e.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9fm2pb3j.css';
import '../../css/j/ju867_caf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g83v6qa_e secondary"/><g class="dt0cm9dhy primary"><path class="x9fm2pb3j"/><path class="ju867_caf"/></g>`,
		"fallback": "iconaut:outlet-type-a-duo",
	});
}

export default Component;
