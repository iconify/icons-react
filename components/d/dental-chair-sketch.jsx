import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bx94mrbnp.css';
import '../../css/k/kuiglsbgb.css';
import '../../css/b/berlmv5rk.css';
import '../../css/v/ve3i-c-od.css';
import '../../css/a/a7qdnq2ai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bx94mrbnp"/><path class="kuiglsbgb wm-k"/><path class="berlmv5rk wm-k"/><path class="ve3i-c-od wm-a"/><path class="a7qdnq2ai wm-a"/></g>`,
		"fallback": "withicons:dental-chair-sketch",
	});
}

export default Component;
