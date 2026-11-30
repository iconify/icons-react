import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cso-mgh3z.css';
import '../../css/a/amxy85ltl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cso-mgh3z"/><path class="amxy85ltl"/></g>`,
		"fallback": "kubai-line:tree-pine",
	});
}

export default Component;
