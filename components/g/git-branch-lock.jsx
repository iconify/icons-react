import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2hyaab2l.css';
import '../../css/i/iaji0abaq.css';
import '../../css/p/pmgxe6ilg.css';
import '../../css/q/qhc7eacyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="f2hyaab2l"/><circle class="iaji0abaq"/><circle class="pmgxe6ilg"/><line x1="6.5" x2="6.5" y1="7.75" y2="16.25"/><path class="qhc7eacyu"/></g>`,
		"fallback": "nodo:git-branch-lock",
	});
}

export default Component;
