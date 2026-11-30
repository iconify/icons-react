import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wadcfvb0h.css';
import '../../css/g/g51wfcbvd.css';
import '../../css/r/rfaxk7b7c.css';
import '../../css/t/t16v8pffg.css';
import '../../css/a/a05vi56mf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wadcfvb0h"/><path class="g51wfcbvd"/><path class="rfaxk7b7c"/><path class="t16v8pffg"/><path class="a05vi56mf"/></g>`,
		"fallback": "kineticons:align-vertical-justify-start-filled",
	});
}

export default Component;
