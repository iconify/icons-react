import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o7h6jveqa.css';
import '../../css/b/bvul5tb7d.css';
import '../../css/i/ip18zabfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="o7h6jveqa"/><path class="bvul5tb7d"/><path class="ip18zabfj"/></g>`,
		"fallback": "nodo:yoga-mat",
	});
}

export default Component;
