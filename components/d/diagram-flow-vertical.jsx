import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p5gw4-bye.css';
import '../../css/l/l9km9eb5n.css';
import '../../css/u/uh-mukb5h.css';
import '../../css/r/r-5cqhvbu.css';
import '../../css/c/cen6y_bgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p5gw4-bye"/><path class="l9km9eb5n"/><path class="uh-mukb5h"/><path class="r-5cqhvbu"/><path class="cen6y_bgg"/></g>`,
		"fallback": "kubai-line:diagram-flow-vertical",
	});
}

export default Component;
