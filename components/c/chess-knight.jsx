import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k8vyzim1f.css';
import '../../css/k/kwvav1b0n.css';
import '../../css/g/gqi_96bmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k8vyzim1f"/><rect class="kwvav1b0n"/><circle class="gqi_96bmp"/></g>`,
		"fallback": "nodo:chess-knight",
	});
}

export default Component;
