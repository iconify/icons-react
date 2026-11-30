import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_jwnwxld.css';
import '../../css/a/azj37obeu.css';
import '../../css/u/uxoar_31z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m_jwnwxld"/><path class="azj37obeu"/><path class="uxoar_31z"/></g>`,
		"fallback": "kineticons:power-duotone",
	});
}

export default Component;
