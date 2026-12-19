import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xtaeqzboq.css';
import '../../css/s/sa_ppxb3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xtaeqzboq"/><path class="sa_ppxb3l"/></g>`,
		"fallback": "fmicon:battery-empty-twotone",
	});
}

export default Component;
