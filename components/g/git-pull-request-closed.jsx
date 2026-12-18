import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/i/iaji0abaq.css';
import '../../css/m/mhcz3692u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="iaji0abaq"/><circle class="mhcz3692u"/><line x1="6.5" x2="6.5" y1="7.75" y2="16.25"/><line x1="17.5" x2="17.5" y1="16.25" y2="11.5"/><line x1="15.5" x2="19.5" y1="4" y2="8"/><line x1="19.5" x2="15.5" y1="4" y2="8"/></g>`,
		"fallback": "nodo:git-pull-request-closed",
	});
}

export default Component;
