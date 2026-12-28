import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xsm4cfk7e.css';
import '../../css/o/ocaezf9de.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xsm4cfk7e"/><path class="ocaezf9de"/></g>`,
		"fallback": "kubai-line:section",
	});
}

export default Component;
