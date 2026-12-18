import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/w/w_mp8m_5m.css';
import '../../css/o/ou3-o7b-x.css';
import '../../css/j/ji552obnj.css';
import '../../css/j/j_u2gbc5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="w_mp8m_5m"/><path class="ou3-o7b-x"/><path class="ji552obnj"/><path class="j_u2gbc5n"/></g>`,
		"fallback": "biskit:mobile-foldable",
	});
}

export default Component;
