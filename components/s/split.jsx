import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vam8mzafn.css';
import '../../css/i/irpckzbpp.css';
import '../../css/y/yqqzgsbhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vam8mzafn"/><path class="irpckzbpp"/><path class="yqqzgsbhi"/></g>`,
		"fallback": "kubai-line:split",
	});
}

export default Component;
