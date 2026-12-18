import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fmqf54-ne.css';
import '../../css/z/zce6hjkyd.css';
import '../../css/c/cx-_gs83r.css';
import '../../css/p/p59nndebr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fmqf54-ne"/><circle class="zce6hjkyd"/><circle class="cx-_gs83r"/><circle class="p59nndebr"/></g>`,
		"fallback": "nodo:litter-box",
	});
}

export default Component;
