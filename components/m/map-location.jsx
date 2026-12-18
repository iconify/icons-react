import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/b/bueohwb1z.css';
import '../../css/m/mc8zhcomf.css';
import '../../css/i/izq57abyq.css';
import '../../css/k/kq_a2ynti.css';
import '../../css/y/yh0chbzbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="bueohwb1z"/><path class="mc8zhcomf"/><path class="izq57abyq"/><path class="kq_a2ynti"/><path class="yh0chbzbb"/></g>`,
		"fallback": "biskit:map-location",
	});
}

export default Component;
