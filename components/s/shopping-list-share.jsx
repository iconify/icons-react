import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ysh14hbli.css';
import '../../css/k/k8e0vubqu.css';
import '../../css/p/pb8op5b7k.css';
import '../../css/c/c9uapbcsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ysh14hbli"/><path class="k8e0vubqu"/><circle class="pb8op5b7k"/><path class="c9uapbcsj"/></g>`,
		"fallback": "nodo:shopping-list-share",
	});
}

export default Component;
