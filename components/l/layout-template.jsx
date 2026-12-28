import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f425ffb4u.css';
import '../../css/a/a65qvbc4e.css';
import '../../css/f/f78ucehdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f425ffb4u"/><path class="a65qvbc4e"/><path class="f78ucehdl"/></g>`,
		"fallback": "kubai-line:layout-template",
	});
}

export default Component;
