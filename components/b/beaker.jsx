import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p9hlapkmm.css';
import '../../css/f/f7ic6pbia.css';
import '../../css/a/a447rsbdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p9hlapkmm"/><path class="f7ic6pbia"/><path class="a447rsbdo"/></g>`,
		"fallback": "kubai-line:beaker",
	});
}

export default Component;
