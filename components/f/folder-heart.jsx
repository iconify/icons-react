import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/tfzd_wb7f.css';
import '../../css/q/qamk5fw2h.css';
import '../../css/r/r1hhwpbya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="tfzd_wb7f"/><path class="qamk5fw2h"/><path class="r1hhwpbya"/></g>`,
		"fallback": "withicons-bauhaus:folder-heart",
	});
}

export default Component;
