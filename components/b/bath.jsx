import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zc6iifbao.css';
import '../../css/w/wnvnudazu.css';
import '../../css/n/ndavkbnff.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zc6iifbao"/><path class="wnvnudazu"/><path class="ndavkbnff"/></g>`,
		"fallback": "kubai-duotone:bath",
	});
}

export default Component;
