import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c4ucqxb7a.css';
import '../../css/x/xrmpdsbqd.css';
import '../../css/h/h8ryorltg.css';
import '../../css/x/xshwcabjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c4ucqxb7a"/><path class="xrmpdsbqd"/><path class="h8ryorltg"/><path class="xshwcabjh"/></g>`,
		"fallback": "kubai-line:trending-up-down",
	});
}

export default Component;
