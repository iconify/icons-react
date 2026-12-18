import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i3u9yvb5d.css';
import '../../css/n/nzhrrbbjk.css';
import '../../css/h/heb8x4bqh.css';
import '../../css/h/h72x7lbiw.css';
import '../../css/j/jy1mgn2la.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="i3u9yvb5d"/><circle class="nzhrrbbjk"/><path class="heb8x4bqh"/><rect class="h72x7lbiw"/><line x1="5.25" x2="7.75" y1="9.5" y2="9.5"/><circle class="jy1mgn2la"/></g>`,
		"fallback": "nodo:badge-reader",
	});
}

export default Component;
