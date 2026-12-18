import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j78w0m21j.css';
import '../../css/x/xql02dbds.css';
import '../../css/t/tm2jjrbfq.css';
import '../../css/s/s9d8c4bsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j78w0m21j"/><path class="xql02dbds"/><circle class="tm2jjrbfq"/><path class="s9d8c4bsj"/></g>`,
		"fallback": "nodo:swatches-plus",
	});
}

export default Component;
