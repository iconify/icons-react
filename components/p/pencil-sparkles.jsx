import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y-ckeqbiz.css';
import '../../css/k/kpp63nccp.css';
import '../../css/t/tiugkrb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y-ckeqbiz"/><path class="kpp63nccp"/><path class="tiugkrb8j"/></g>`,
		"fallback": "kubai-line:pencil-sparkles",
	});
}

export default Component;
