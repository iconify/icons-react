import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mrjk7yu2f.css';
import '../../css/g/gjfienbtb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mrjk7yu2f"/><path class="gjfienbtb"/></g>`,
		"fallback": "kubai-line:axe",
	});
}

export default Component;
