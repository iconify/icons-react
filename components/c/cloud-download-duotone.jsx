import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ycr-nlf6t.css';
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
		"content": `<g class="dt0cm9dhy"><path class="ycr-nlf6t"/><path class="d3rwds22f"/><path class="erumosb7x"/><path class="a171m_bbe"/></g>`,
		"fallback": "kineticons:cloud-download-duotone",
	});
}

export default Component;
