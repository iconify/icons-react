import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7v-pebnk.css';
import '../../css/j/jcz6aac0l.css';
import '../../css/y/yvyeq8brc.css';
import '../../css/f/fq17uijpk.css';
import '../../css/l/luw3jwbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="q7v-pebnk"/><circle class="jcz6aac0l"/><circle class="yvyeq8brc"/><circle class="fq17uijpk"/><circle class="luw3jwbbi"/><line x1="7.25" x2="9.75" y1="7" y2="7"/><line x1="7.25" x2="9.75" y1="7" y2="17"/><line x1="7.25" x2="9.75" y1="17" y2="7"/><line x1="7.25" x2="9.75" y1="17" y2="17"/><line x1="14.25" x2="16.75" y1="7" y2="12"/><line x1="14.25" x2="16.75" y1="17" y2="12"/></g>`,
		"fallback": "nodo:neural-network",
	});
}

export default Component;
