import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/eaa22g_uu.css';
import '../../css/s/s29q_5bdg.css';
import '../../css/b/bpnc_ebor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="eaa22g_uu"/><path class="s29q_5bdg"/><path class="bpnc_ebor"/></g>`,
		"fallback": "biskit:asterisk",
	});
}

export default Component;
