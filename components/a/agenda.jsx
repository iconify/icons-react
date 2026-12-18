import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jczt17j-j.css';
import '../../css/b/bu0pvzdvr.css';
import '../../css/o/ovk6isbzk.css';
import '../../css/l/l4hijeb0l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jczt17j-j"/><line x1="9" x2="9" y1="3" y2="6"/><line x1="15" x2="15" y1="3" y2="6"/><circle class="bu0pvzdvr"/><line x1="11" x2="16" y1="10" y2="10"/><circle class="ovk6isbzk"/><line x1="11" x2="16" y1="13.75" y2="13.75"/><circle class="l4hijeb0l"/><line x1="11" x2="14" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:agenda",
	});
}

export default Component;
