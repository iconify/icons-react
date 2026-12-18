import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ysp5zk7hz.css';
import '../../css/x/xd29djnsj.css';
import '../../css/o/o8p92ubfv.css';
import '../../css/z/ziy_e6btg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ysp5zk7hz"/><path class="xd29djnsj"/><circle class="o8p92ubfv"/><path class="ziy_e6btg"/></g>`,
		"fallback": "nodo:digital-photo-frame",
	});
}

export default Component;
