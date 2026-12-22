import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vi6jp1smb.css';
import '../../css/f/f8chbv07o.css';
import '../../css/w/w0lidlybf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vi6jp1smb"/><path class="f8chbv07o"/><path class="w0lidlybf"/></g>`,
		"fallback": "matita:school",
	});
}

export default Component;
