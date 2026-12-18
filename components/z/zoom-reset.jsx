import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jqm63dyww.css';
import '../../css/b/b8xp6ccmg.css';
import '../../css/t/tfcpqrbxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="jqm63dyww"/><line x1="16.2" x2="20.5" y1="16.2" y2="20.5"/><path class="b8xp6ccmg"/><path class="tfcpqrbxr"/></g>`,
		"fallback": "nodo:zoom-reset",
	});
}

export default Component;
