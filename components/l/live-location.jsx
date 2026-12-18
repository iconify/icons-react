import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a9pmnt3vq.css';
import '../../css/m/m7h7ptblz.css';
import '../../css/c/co3x7rbjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a9pmnt3vq"/><circle class="m7h7ptblz"/><path class="co3x7rbjb"/></g>`,
		"fallback": "nodo:live-location",
	});
}

export default Component;
