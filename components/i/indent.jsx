import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to0c2ub7t.css';
import '../../css/d/dtla2mdeu.css';
import '../../css/x/xd1m7x8hw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to0c2ub7t"><path class="dtla2mdeu"/><path class="xd1m7x8hw"/></g>`,
		"fallback": "codex:indent",
	});
}

export default Component;
