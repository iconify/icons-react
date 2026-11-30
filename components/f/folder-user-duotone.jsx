import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s7dgkop2y.css';
import '../../css/k/kw9vwzbec.css';
import '../../css/w/wzwe89bpc.css';
import '../../css/u/ubqedtzco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s7dgkop2y"/><path class="kw9vwzbec"/><path class="wzwe89bpc"/><path class="ubqedtzco"/><path class="kw9vwzbec"/></g>`,
		"fallback": "kineticons:folder-user-duotone",
	});
}

export default Component;
