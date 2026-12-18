import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t-zup4b5i.css';
import '../../css/k/k3fum3bfs.css';
import '../../css/j/j6ub4l_7a.css';
import '../../css/c/ci4brpb-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t-zup4b5i"/><path class="k3fum3bfs"/><path class="j6ub4l_7a"/><path class="ci4brpb-h"/></g>`,
		"fallback": "kubai-line:diagram-sankey",
	});
}

export default Component;
