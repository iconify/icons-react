import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ie65_7x2t.css';
import '../../css/i/im59npb9m.css';
import '../../css/m/msn2h5l-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ie65_7x2t"/><path class="im59npb9m"/><path class="msn2h5l-d"/></g>`,
		"fallback": "kubai-line:pencil-line",
	});
}

export default Component;
