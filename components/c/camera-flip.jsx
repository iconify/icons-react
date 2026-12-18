import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_fqhibhp.css';
import '../../css/k/kgyrcub4x.css';
import '../../css/r/rf0q3sbzl.css';
import '../../css/b/b0rqnjnei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_fqhibhp"/><path class="kgyrcub4x"/><path class="rf0q3sbzl"/><path class="b0rqnjnei"/></g>`,
		"fallback": "nodo:camera-flip",
	});
}

export default Component;
