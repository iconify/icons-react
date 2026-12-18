import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/evrd4nb1n.css';
import '../../css/d/dae-ibvbk.css';
import '../../css/p/pj_vk7klz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="evrd4nb1n"/><path class="dae-ibvbk"/><path class="pj_vk7klz"/></g>`,
		"fallback": "kubai-line:link-2",
	});
}

export default Component;
