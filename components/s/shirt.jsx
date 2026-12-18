import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x8k7at3uc.css';
import '../../css/l/lk_vj8b7q.css';
import '../../css/j/j8fke7y4e.css';
import '../../css/n/nmdbwgbnz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x8k7at3uc"/><path class="lk_vj8b7q"/><circle class="j8fke7y4e"/><circle class="nmdbwgbnz"/></g>`,
		"fallback": "nodo:shirt",
	});
}

export default Component;
