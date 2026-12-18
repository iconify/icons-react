import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mcdk4ybke.css';
import '../../css/s/sx1atw83f.css';
import '../../css/m/m25qnx49p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mcdk4ybke"/><path class="sx1atw83f"/><path class="m25qnx49p"/></g>`,
		"fallback": "kubai-line:currency-pound",
	});
}

export default Component;
