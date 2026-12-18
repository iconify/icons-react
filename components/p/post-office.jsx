import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fltni6byo.css';
import '../../css/x/xp-vsvbpo.css';
import '../../css/v/v4nbibcbg.css';
import '../../css/a/ad4wjizbu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fltni6byo"/><path class="xp-vsvbpo"/><line x1="2.75" x2="21.25" y1="21" y2="21"/><rect class="v4nbibcbg"/><path class="ad4wjizbu"/></g>`,
		"fallback": "nodo:post-office",
	});
}

export default Component;
