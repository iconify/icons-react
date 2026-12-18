import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/otjorcvzd.css';
import '../../css/j/jrt5qhbrk.css';
import '../../css/v/vgx3wfbro.css';
import '../../css/w/wtovpsb5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="otjorcvzd"/><circle class="jrt5qhbrk"/><line x1="2.75" x2="21.25" y1="14.5" y2="14.5"/><path class="vgx3wfbro"/><line x1="8.5" x2="8.5" y1="14.5" y2="20.5"/><line x1="12" x2="12" y1="14.5" y2="20.5"/><line x1="15.5" x2="15.5" y1="14.5" y2="20.5"/><path class="wtovpsb5s"/></g>`,
		"fallback": "nodo:dish-rack",
	});
}

export default Component;
