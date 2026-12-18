import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kfcan_b4f.css';
import '../../css/h/hbloa4bev.css';
import '../../css/u/uyaerccrt.css';
import '../../css/y/yhi1sj4jx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kfcan_b4f"/><line x1="7" x2="8.5" y1="6.6" y2="13.1"/><line x1="11" x2="12.5" y1="5.6" y2="12.1"/><path class="hbloa4bev"/><line x1="8.75" x2="15.25" y1="17.5" y2="17.5"/><circle class="uyaerccrt"/><circle class="yhi1sj4jx"/></g>`,
		"fallback": "nodo:concrete-mixer",
	});
}

export default Component;
