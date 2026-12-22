import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/c/c244gunvx.css';
import '../../css/j/j1dxezczw.css';
import '../../css/m/mw-h8jduh.css';
import '../../css/w/wu-_vgblz.css';
import '../../css/z/zpj87ibwq.css';
import '../../css/c/c63ucsb2y.css';
import '../../css/e/e207i2bbm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="c244gunvx"/><path class="j1dxezczw"/><path class="mw-h8jduh"/><path class="wu-_vgblz"/><path class="zpj87ibwq"/><path class="c63ucsb2y"/><path class="e207i2bbm"/></g>`,
		"fallback": "matita:usb",
	});
}

export default Component;
