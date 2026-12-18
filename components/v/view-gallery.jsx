import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x904zobza.css';
import '../../css/f/fhgjrkb9t.css';
import '../../css/a/agzs2i6lk.css';
import '../../css/i/iv8w6tk0f.css';
import '../../css/w/wtsov983d.css';
import '../../css/o/oqjhudq_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="x904zobza"/><path class="fhgjrkb9t"/><circle class="agzs2i6lk"/><rect class="iv8w6tk0f"/><rect class="wtsov983d"/><rect class="oqjhudq_p"/></g>`,
		"fallback": "nodo:view-gallery",
	});
}

export default Component;
