import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s0uh7kvqu.css';
import '../../css/y/y9l4gd35k.css';
import '../../css/y/yq6q8ktmy.css';
import '../../css/z/zyr0wjjtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s0uh7kvqu"/><circle class="y9l4gd35k"/><circle class="yq6q8ktmy"/><path class="zyr0wjjtc"/></g>`,
		"fallback": "nodo:lion",
	});
}

export default Component;
