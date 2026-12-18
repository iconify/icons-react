import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z68us-l8c.css';
import '../../css/c/cvkc-vb1m.css';
import '../../css/m/mk7kbboqc.css';
import '../../css/s/s9mfcwb9k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z68us-l8c"/><line x1="3" x2="13.5" y1="11.5" y2="2.75"/><path class="cvkc-vb1m"/><line x1="19.5" x2="19.5" y1="5.75" y2="16.75"/><line x1="3" x2="21" y1="16.75" y2="16.75"/><circle class="mk7kbboqc"/><circle class="s9mfcwb9k"/></g>`,
		"fallback": "nodo:boarding-stairs",
	});
}

export default Component;
