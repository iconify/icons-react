import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aho6-kbub.css';
import '../../css/n/n2zmska9i.css';
import '../../css/l/ln47e6bve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aho6-kbub"/><rect class="n2zmska9i"/><circle class="ln47e6bve"/></g>`,
		"fallback": "nodo:cash",
	});
}

export default Component;
