import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uf_wwvbrz.css';
import '../../css/y/y71ss03yo.css';
import '../../css/p/p35c3m81b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uf_wwvbrz"/><path class="y71ss03yo"/><path class="p35c3m81b"/></g>`,
		"fallback": "kubai-line:trackpad",
	});
}

export default Component;
