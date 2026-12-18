import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dgkriibzp.css';
import '../../css/n/n_rdkpbzx.css';
import '../../css/y/y7ois6b7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dgkriibzp"/><path class="n_rdkpbzx"/><line x1="12" x2="12" y1="14.75" y2="21"/><path class="y7ois6b7k"/></g>`,
		"fallback": "nodo:tulip",
	});
}

export default Component;
