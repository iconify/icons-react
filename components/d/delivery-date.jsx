import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/ggjyi3byx.css';
import '../../css/o/o-ebfbcrg.css';
import '../../css/z/zazk5s-yk.css';
import '../../css/z/zg56rbboq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ggjyi3byx"/><path class="o-ebfbcrg"/><rect class="zazk5s-yk"/><path class="zg56rbboq"/></g>`,
		"fallback": "siunta:delivery-date",
	});
}

export default Component;
