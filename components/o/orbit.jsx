import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e-2-i017w.css';
import '../../css/g/go_2147iz.css';
import '../../css/t/tqx6waccs.css';
import '../../css/u/unw9rnyok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e-2-i017w"/><path class="go_2147iz"/><circle class="tqx6waccs"/><path class="unw9rnyok"/></g>`,
		"fallback": "nodo:orbit",
	});
}

export default Component;
