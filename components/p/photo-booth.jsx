import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ky4v2ibuk.css';
import '../../css/c/cswgn7air.css';
import '../../css/c/casohmb1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ky4v2ibuk"/><line x1="3" x2="21" y1="21" y2="21"/><line x1="4.5" x2="19.5" y1="8" y2="8"/><path class="cswgn7air"/><circle class="casohmb1r"/></g>`,
		"fallback": "nodo:photo-booth",
	});
}

export default Component;
