import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dtl23o_xq.css';
import '../../css/i/iv8w_zbzh.css';
import '../../css/l/lyok8tb9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><circle class="dtl23o_xq"/><circle class="iv8w_zbzh"/><circle class="lyok8tb9e"/></g>`,
		"fallback": "meteor-icons:asana",
	});
}

export default Component;
