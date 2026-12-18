import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htjte-izn.css';
import '../../css/l/lejta_bla.css';
import '../../css/w/wjcyrvb5d.css';
import '../../css/c/cl80qpb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htjte-izn"/><path class="lejta_bla"/><path class="wjcyrvb5d"/><path class="cl80qpb5j"/></g>`,
		"fallback": "kubai-line:line-height",
	});
}

export default Component;
