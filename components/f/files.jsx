import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n0aeedczc.css';
import '../../css/c/cgt_nj93v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n0aeedczc"/><path class="cgt_nj93v"/></g>`,
		"fallback": "nodo:files",
	});
}

export default Component;
