import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g1nbhe1lh.css';
import '../../css/l/lgxiwgmzy.css';
import '../../css/b/bwfyn9d1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="g1nbhe1lh"/><path class="lgxiwgmzy"/><circle class="bwfyn9d1q"/></g>`,
		"fallback": "nodo:money-clip",
	});
}

export default Component;
