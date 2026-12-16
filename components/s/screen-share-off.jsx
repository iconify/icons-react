import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/ak1hvcwgu.css';
import '../../css/q/q6lk0mb6n.css';
import '../../css/u/u6lcmebpx.css';
import '../../css/n/n329x3z6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ak1hvcwgu wm-k"/><path class="q6lk0mb6n"/><path class="u6lcmebpx"/><path class="n329x3z6h wm-s"/></g>`,
		"fallback": "withicons-bauhaus:screen-share-off",
	});
}

export default Component;
