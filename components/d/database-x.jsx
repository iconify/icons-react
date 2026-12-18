import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gfp64sb4u.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/x/xba47gbqy.css';
import '../../css/j/jhvqjybjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gfp64sb4u"/><path class="s-xpyac_b"/><path class="xba47gbqy"/><path class="jhvqjybjh"/></g>`,
		"fallback": "kubai-line:database-x",
	});
}

export default Component;
