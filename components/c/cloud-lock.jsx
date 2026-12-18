import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b8ihuohux.css';
import '../../css/d/dz0zfxenq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b8ihuohux"/><path class="dz0zfxenq"/></g>`,
		"fallback": "nodo:cloud-lock",
	});
}

export default Component;
