import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/stc2s82zg.css';
import '../../css/q/qguw1rbba.css';
import '../../css/n/nw27fzzab.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="stc2s82zg"/><path class="qguw1rbba"/><line x1="17" x2="17" y1="16" y2="20.5"/><path class="nw27fzzab"/></g>`,
		"fallback": "nodo:snowmobile",
	});
}

export default Component;
