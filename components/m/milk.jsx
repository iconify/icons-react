import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zztk5ib5j.css';
import '../../css/v/vmln8oign.css';
import '../../css/j/jptqswbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zztk5ib5j"/><path class="vmln8oign"/><path class="jptqswbcn"/></g>`,
		"fallback": "kubai-line:milk",
	});
}

export default Component;
