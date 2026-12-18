import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m9dgfdckx.css';
import '../../css/h/hwk1ldbmg.css';
import '../../css/o/oig85rbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="m9dgfdckx"/><path class="hwk1ldbmg"/><path class="oig85rbsl"/></g>`,
		"fallback": "kubai-line:unfold-horizontal",
	});
}

export default Component;
