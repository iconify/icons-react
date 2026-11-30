import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/asontzeay.css';
import '../../css/v/vmzn6acel.css';
import '../../css/r/r9l__5bga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="asontzeay"/><path class="vmzn6acel"/><path class="r9l__5bga"/></g>`,
		"fallback": "kubai-line:bunsen-burner",
	});
}

export default Component;
