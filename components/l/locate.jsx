import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uoukwf_tw.css';
import '../../css/l/lgxvgswlu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uoukwf_tw"/><path class="lgxvgswlu"/></g>`,
		"fallback": "kubai-line:locate",
	});
}

export default Component;
