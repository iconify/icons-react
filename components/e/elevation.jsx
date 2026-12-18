import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aeagufb4n.css';
import '../../css/h/hqyp8ybjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aeagufb4n"/><line x1="2.75" x2="21.25" y1="20.5" y2="20.5"/><line x1="19.25" x2="19.25" y1="20.5" y2="4"/><path class="hqyp8ybjh"/></g>`,
		"fallback": "nodo:elevation",
	});
}

export default Component;
