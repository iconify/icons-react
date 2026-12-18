import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tad-gqqbr.css';
import '../../css/k/k9c0jbc6e.css';
import '../../css/w/w76keffup.css';
import '../../css/z/zhw4ml5wq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="tad-gqqbr"/><path class="k9c0jbc6e"/><circle class="w76keffup"/><path class="zhw4ml5wq"/></g>`,
		"fallback": "nodo:water-polo",
	});
}

export default Component;
