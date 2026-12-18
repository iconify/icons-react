import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/p/pga01nzer.css';
import '../../css/u/uy5h9v1dx.css';
import '../../css/o/o_tljfouu.css';
import '../../css/s/sm007vb_d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="pga01nzer"/><path class="uy5h9v1dx"/><path class="o_tljfouu"/><path class="sm007vb_d"/></g>`,
		"fallback": "biskit:paragraph-spacing",
	});
}

export default Component;
