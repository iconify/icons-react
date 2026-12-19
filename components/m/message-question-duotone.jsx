import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vmujifpsb.css';
import '../../css/l/lwz3h7bih.css';
import '../../css/r/rpryogb2j.css';
import '../../css/b/bmkxr-b0o.css';
import '../../css/v/vbusxn1ge.css';
import '../../css/n/njxkpbbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vmujifpsb"/><path class="lwz3h7bih"/><path class="rpryogb2j"/></g><path class="bmkxr-b0o"/><path class="vbusxn1ge"/><path class="njxkpbbcn"/></g>`,
		"fallback": "fmicon:message-question-duotone",
	});
}

export default Component;
