import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/momtzlu5j.css';
import '../../css/o/ou2gv2bzj.css';
import '../../css/c/cyknvjbna.css';
import '../../css/a/aa2cgfv6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="momtzlu5j"/><path class="ou2gv2bzj"/><path class="cyknvjbna"/><path class="aa2cgfv6e"/></g>`,
		"fallback": "biskit:camera",
	});
}

export default Component;
