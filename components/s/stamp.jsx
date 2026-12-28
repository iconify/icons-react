import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rizhbdw2i.css';
import '../../css/v/vikheqbim.css';
import '../../css/g/gnonu16ak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rizhbdw2i"/><path class="vikheqbim"/><path class="gnonu16ak"/></g>`,
		"fallback": "kubai-line:stamp",
	});
}

export default Component;
