import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/x/xnhwcybvx.css';
import '../../css/i/iqhbohbfd.css';
import '../../css/h/haezs7p7l.css';
import '../../css/q/qcfkmzvzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="xnhwcybvx"/><path class="iqhbohbfd"/><path class="haezs7p7l"/><path class="qcfkmzvzb"/></g>`,
		"fallback": "biskit:cloud-storm",
	});
}

export default Component;
