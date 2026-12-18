import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h1mpgzb8h.css';
import '../../css/b/b6ybteb2y.css';
import '../../css/o/o96uanfkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h1mpgzb8h"/><path class="b6ybteb2y"/><path class="o96uanfkn"/></g>`,
		"fallback": "kubai-line:chart-pyramid",
	});
}

export default Component;
