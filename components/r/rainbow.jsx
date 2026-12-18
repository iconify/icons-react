import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/srzgk7jml.css';
import '../../css/q/q20jte2_z.css';
import '../../css/y/yykei3bja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="srzgk7jml"/><path class="q20jte2_z"/><path class="yykei3bja"/></g>`,
		"fallback": "nodo:rainbow",
	});
}

export default Component;
