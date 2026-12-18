import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/q/qiaz6qohd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="qiaz6qohd"/><line x1="8.5" x2="15.5" y1="14" y2="14"/><line x1="8.5" x2="12.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:file-bookmark",
	});
}

export default Component;
