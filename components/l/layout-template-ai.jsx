import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vszmqcc3y.css';
import '../../css/a/a65qvbc4e.css';
import '../../css/f/f78ucehdl.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vszmqcc3y"/><path class="a65qvbc4e"/><path class="f78ucehdl"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:layout-template-ai",
	});
}

export default Component;
