import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uqzgrzbdo.css';
import '../../css/t/tbtt7zb0b.css';
import '../../css/f/f52kdwbyk.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/e/e8mazpb8o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uqzgrzbdo"/><path class="tbtt7zb0b"/><path class="f52kdwbyk"/><path class="asiyx6b6t"/><path class="e8mazpb8o"/></g>`,
		"fallback": "kubai-line:outdent",
	});
}

export default Component;
