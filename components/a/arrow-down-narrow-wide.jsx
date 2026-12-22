import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/l/l76jubbgd.css';
import '../../css/k/ks-1mubdp.css';
import '../../css/s/subdtuwhr.css';
import '../../css/f/f8v3rfbip.css';
import '../../css/t/tlvjy4iqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="l76jubbgd"/><path class="ks-1mubdp"/><path class="subdtuwhr"/><path class="f8v3rfbip"/><path class="tlvjy4iqw"/></g>`,
		"fallback": "matita:arrow-down-narrow-wide",
	});
}

export default Component;
