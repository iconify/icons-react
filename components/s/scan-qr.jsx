import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1v86abpj.css';
import '../../css/s/s-14ybbhv.css';
import '../../css/x/x_y_gjb2c.css';
import '../../css/y/y1x_xcrpk.css';
import '../../css/k/kcdkih7rm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y1v86abpj"/><rect class="s-14ybbhv"/><rect class="x_y_gjb2c"/><rect class="y1x_xcrpk"/><path class="kcdkih7rm"/></g>`,
		"fallback": "siunta:scan-qr",
	});
}

export default Component;
