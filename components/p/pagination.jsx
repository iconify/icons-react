import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hlf7colgb.css';
import '../../css/h/hf5203b0z.css';
import '../../css/l/lgbehmb8w.css';
import '../../css/j/jz_q51-av.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hlf7colgb"/><rect class="hf5203b0z"/><circle class="lgbehmb8w"/><path class="jz_q51-av"/></g>`,
		"fallback": "nodo:pagination",
	});
}

export default Component;
