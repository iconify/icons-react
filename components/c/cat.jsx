import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ii8nppb4o.css';
import '../../css/j/j_ww7_b1e.css';
import '../../css/g/gtc4iceqv.css';
import '../../css/x/xltdvabpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ii8nppb4o"/><circle class="j_ww7_b1e"/><circle class="gtc4iceqv"/><path class="xltdvabpj"/></g>`,
		"fallback": "nodo:cat",
	});
}

export default Component;
