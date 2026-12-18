import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kpg_a8bqm.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/q/qt0suzb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kpg_a8bqm"/><path class="pnsb4zi6b"/><path class="qt0suzb1d"/></g>`,
		"fallback": "kubai-line:mail-minus",
	});
}

export default Component;
