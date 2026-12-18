import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qiee02apy.css';
import '../../css/g/g7z0vik9r.css';
import '../../css/w/w4y0zdb1t.css';
import '../../css/f/f_dqr_7ek.css';
import '../../css/h/hwifnpb2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qiee02apy"/><path class="g7z0vik9r"/><path class="w4y0zdb1t"/><path class="f_dqr_7ek"/><path class="hwifnpb2v"/></g>`,
		"fallback": "biskit:passport",
	});
}

export default Component;
