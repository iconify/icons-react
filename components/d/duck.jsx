import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lwa84c-4g.css';
import '../../css/p/pokmqfbiq.css';
import '../../css/e/e11t4sd1u.css';
import '../../css/d/d813vbbyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lwa84c-4g"/><path class="pokmqfbiq"/><circle class="e11t4sd1u"/><path class="d813vbbyi"/></g>`,
		"fallback": "nodo:duck",
	});
}

export default Component;
