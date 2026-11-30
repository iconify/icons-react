import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/e3bgwy-xz.css';
import '../../css/t/tcjbcmbfa.css';
import '../../css/j/jga6bacwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="e3bgwy-xz"/><path class="tcjbcmbfa"/><path class="jga6bacwl"/></g>`,
		"fallback": "kubai-line:user-minus",
	});
}

export default Component;
