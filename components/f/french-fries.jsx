import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z7xgwbh3d.css';
import '../../css/j/jd06scc-p.css';
import '../../css/l/luf-qdbdl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="z7xgwbh3d"/><path class="jd06scc-p"/><path class="luf-qdbdl"/></g>`,
		"fallback": "withicons-bauhaus:french-fries",
	});
}

export default Component;
