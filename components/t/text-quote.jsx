import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/w/wjcyrvb5d.css';
import '../../css/c/cl80qpb5j.css';
import '../../css/g/gwsgqbb7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="wjcyrvb5d"/><path class="cl80qpb5j"/><path class="gwsgqbb7k"/></g>`,
		"fallback": "kubai-line:text-quote",
	});
}

export default Component;
