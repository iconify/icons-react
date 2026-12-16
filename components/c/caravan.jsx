import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/lyx2a7bid.css';
import '../../css/s/srz91lb9a.css';
import '../../css/w/wr9d507lh.css';
import '../../css/w/wmoeqjbxu.css';
import '../../css/u/u5eyqs36l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="lyx2a7bid wm-k"/><path class="srz91lb9a wm-a"/><path class="wm-k wr9d507lh"/><path class="wmoeqjbxu"/><path class="u5eyqs36l"/></g>`,
		"fallback": "withicons-bauhaus:caravan",
	});
}

export default Component;
