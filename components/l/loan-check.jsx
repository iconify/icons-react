import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae9hytb0m.css';
import '../../css/f/fzpfdxbxc.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ae9hytb0m"/><line x1="15.25" x2="8.75" y1="8.75" y2="15.25"/><circle class="fzpfdxbxc"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:loan-check",
	});
}

export default Component;
