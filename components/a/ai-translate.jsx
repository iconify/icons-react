import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/snwguterm.css';
import '../../css/g/g1g1awbfa.css';
import '../../css/b/be_ihom0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="snwguterm"/><line x1="13.5" x2="19.5" y1="18" y2="18"/><line x1="6.75" x2="6.75" y1="2.75" y2="4.75"/><line x1="3" x2="10.5" y1="4.75" y2="4.75"/><path class="g1g1awbfa"/><path class="be_ihom0v"/></g>`,
		"fallback": "nodo:ai-translate",
	});
}

export default Component;
