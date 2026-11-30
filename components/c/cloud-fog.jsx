import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kh8j08bag.css';
import '../../css/r/r6pabecka.css';
import '../../css/s/sucsp3van.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kh8j08bag"/><path class="r6pabecka"/><path class="sucsp3van"/></g>`,
		"fallback": "kubai-line:cloud-fog",
	});
}

export default Component;
