import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n_vs_l3pd.css';
import '../../css/f/fqitrob5u.css';
import '../../css/g/gjam4dbsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="n_vs_l3pd wm-k"/><path class="fqitrob5u wm-s"/><path class="gjam4dbsb wm-s"/></g>`,
		"fallback": "withicons-bauhaus:folder-pen",
	});
}

export default Component;
