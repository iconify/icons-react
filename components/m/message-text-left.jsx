import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rj2-2v3gg.css';
import '../../css/c/copet3ijv.css';
import '../../css/v/vde7uccyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rj2-2v3gg"/><path class="copet3ijv"/><path class="vde7uccyg"/></g>`,
		"fallback": "biskit:message-text-left",
	});
}

export default Component;
