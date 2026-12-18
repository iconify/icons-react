import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/e/ei5m_obve.css';
import '../../css/r/rb4hf0b1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="ei5m_obve"/><path class="rb4hf0b1y"/></g>`,
		"fallback": "kubai-line:weight-scale",
	});
}

export default Component;
