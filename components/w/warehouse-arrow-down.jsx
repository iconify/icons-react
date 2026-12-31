import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j3uqyvhbv.css';
import '../../css/p/pmapy1bkf.css';
import '../../css/n/n908lcbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j3uqyvhbv"/><path class="pmapy1bkf"/><path class="n908lcbls"/></g>`,
		"fallback": "lucide:warehouse-arrow-down",
	});
}

export default Component;
