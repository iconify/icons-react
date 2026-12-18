import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwb06kwsz.css';
import '../../css/m/mg1-p8k2c.css';
import '../../css/p/p57ppx8_c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mwb06kwsz"/><path class="mg1-p8k2c"/><path class="p57ppx8_c"/></g>`,
		"fallback": "nodo:villa",
	});
}

export default Component;
