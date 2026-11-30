import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d2nzl06-h.css';
import '../../css/g/gdcidybeq.css';
import '../../css/y/yyhqvcchl.css';
import '../../css/l/l4qvocrek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d2nzl06-h"/><path class="gdcidybeq"/><path class="yyhqvcchl"/><path class="l4qvocrek"/></g>`,
		"fallback": "kineticons:pipette-filled",
	});
}

export default Component;
