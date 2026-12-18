import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/llwl5tqcb.css';
import '../../css/c/cfxc03b5v.css';
import '../../css/r/ro97d7btz.css';
import '../../css/l/l5ajex2ph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="llwl5tqcb"/><circle class="cfxc03b5v"/><circle class="ro97d7btz"/><circle class="l5ajex2ph"/></g>`,
		"fallback": "nodo:party-horn",
	});
}

export default Component;
