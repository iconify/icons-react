import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xvmsxzbfs.css';
import '../../css/o/o-x3hb8bn.css';
import '../../css/s/srdktobcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xvmsxzbfs"/><path class="o-x3hb8bn"/><line x1="3.5" x2="10.5" y1="19.5" y2="19.5"/><path class="srdktobcp"/><line x1="13.5" x2="20.5" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:font-mono",
	});
}

export default Component;
