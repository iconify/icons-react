import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jqgteibel.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/krd7lqero.css';
import '../../css/h/hl8k4nb8s.css';
import '../../css/d/dmmyql_ml.css';
import '../../css/a/an85iukgj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jqgteibel secondary"/><g class="dt0cm9dhy primary"><path class="krd7lqero"/><path class="hl8k4nb8s"/><path class="dmmyql_ml"/><path class="an85iukgj"/></g>`,
		"fallback": "iconaut:wallet-off-duo",
	});
}

export default Component;
