import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xe6sksfem.css';
import '../../css/j/joogo5b9w.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/y/yazo7scbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xe6sksfem"/><path class="joogo5b9w"/><path class="e7fjltb5i"/><path class="yazo7scbq"/></g>`,
		"fallback": "kineticons:milestone-filled",
	});
}

export default Component;
