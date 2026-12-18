import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/szg-i1bei.css';
import '../../css/u/u2855lssu.css';
import '../../css/c/c7pashb-o.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="szg-i1bei"/><path class="u2855lssu"/><circle class="c7pashb-o"/><path class="hgmq58j-w"/></g>`,
		"fallback": "nodo:pos-terminal-check",
	});
}

export default Component;
