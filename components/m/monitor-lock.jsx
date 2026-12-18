import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n6ms1u42e.css';
import '../../css/d/dz0zfxenq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n6ms1u42e"/><path class="dz0zfxenq"/></g>`,
		"fallback": "nodo:monitor-lock",
	});
}

export default Component;
