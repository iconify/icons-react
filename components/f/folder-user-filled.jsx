import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j_x8czbcg.css';
import '../../css/c/c2tfz8q7n.css';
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
		"content": `<g class="dt0cm9dhy"><path class="j_x8czbcg"/><path class="c2tfz8q7n"/><path class="kw9vwzbec"/><path class="wzwe89bpc"/><path class="ubqedtzco"/></g>`,
		"fallback": "kineticons:folder-user-filled",
	});
}

export default Component;
