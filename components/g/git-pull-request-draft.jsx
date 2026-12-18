import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/i/iaji0abaq.css';
import '../../css/m/mhcz3692u.css';
import '../../css/c/cabb2rbgp.css';
import '../../css/m/m2mu8kt0n.css';
import '../../css/u/u5xg6ijaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="iaji0abaq"/><circle class="mhcz3692u"/><line x1="6.5" x2="6.5" y1="7.75" y2="16.25"/><circle class="cabb2rbgp"/><circle class="m2mu8kt0n"/><circle class="u5xg6ijaw"/></g>`,
		"fallback": "nodo:git-pull-request-draft",
	});
}

export default Component;
