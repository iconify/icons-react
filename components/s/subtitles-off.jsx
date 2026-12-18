import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kln-ydb6d.css';
import '../../css/k/kfclbxb7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kln-ydb6d"/><line x1="6" x2="8" y1="12" y2="12"/><path class="kfclbxb7v"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:subtitles-off",
	});
}

export default Component;
