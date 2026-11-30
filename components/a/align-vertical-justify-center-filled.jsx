import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wadcfvb0h.css';
import '../../css/g/g51wfcbvd.css';
import '../../css/g/g-2rkobme.css';
import '../../css/z/zpmbsqb2n.css';
import '../../css/x/x26a8iq1c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wadcfvb0h"/><path class="g51wfcbvd"/><path class="g-2rkobme"/><path class="zpmbsqb2n"/><path class="x26a8iq1c"/></g>`,
		"fallback": "kineticons:align-vertical-justify-center-filled",
	});
}

export default Component;
