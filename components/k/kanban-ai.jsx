import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l2pzadf3f.css';
import '../../css/x/xng-4w08c.css';
import '../../css/d/dnjq5pbwv.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l2pzadf3f"/><path class="xng-4w08c"/><path class="dnjq5pbwv"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:kanban-ai",
	});
}

export default Component;
