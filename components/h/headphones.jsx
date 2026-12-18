import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pn8s0lbla.css';
import '../../css/g/g-h828y2l.css';
import '../../css/p/pfioo9bzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pn8s0lbla"/><path class="g-h828y2l"/><path class="pfioo9bzj"/></g>`,
		"fallback": "kubai-line:headphones",
	});
}

export default Component;
