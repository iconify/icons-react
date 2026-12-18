import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3fum3bfs.css';
import '../../css/z/z1ybk3w5h.css';
import '../../css/g/gi7preq4v.css';
import '../../css/n/n2wlip-7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k3fum3bfs"/><path class="z1ybk3w5h"/><path class="gi7preq4v"/><path class="n2wlip-7g"/></g>`,
		"fallback": "biskit:text-wrap",
	});
}

export default Component;
