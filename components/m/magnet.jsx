import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tkiz8unos.css';
import '../../css/r/rbbi2lmvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tkiz8unos"/><path class="rbbi2lmvw"/></g>`,
		"fallback": "kubai-line:magnet",
	});
}

export default Component;
