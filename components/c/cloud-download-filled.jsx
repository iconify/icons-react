import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hv6w96v4y.css';
import '../../css/d/d3rwds22f.css';
import '../../css/e/erumosb7x.css';
import '../../css/a/a171m_bbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hv6w96v4y"/><path class="d3rwds22f"/><path class="erumosb7x"/><path class="a171m_bbe"/></g>`,
		"fallback": "kineticons:cloud-download-filled",
	});
}

export default Component;
