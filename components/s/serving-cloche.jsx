import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dqn71kdbk.css';
import '../../css/e/epjomkbdy.css';
import '../../css/j/j75ktgbph.css';
import '../../css/c/cvd_absso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dqn71kdbk"/><line x1="2.75" x2="21.25" y1="18.5" y2="18.5"/><path class="epjomkbdy"/><circle class="j75ktgbph"/><path class="cvd_absso"/></g>`,
		"fallback": "nodo:serving-cloche",
	});
}

export default Component;
