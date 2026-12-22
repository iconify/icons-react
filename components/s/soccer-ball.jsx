import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/h/hzd59jbfz.css';
import '../../css/a/a36-h9b0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="hzd59jbfz"/><path class="a36-h9b0u"/></g>`,
		"fallback": "kubai-line:soccer-ball",
	});
}

export default Component;
