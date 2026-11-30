import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bw4kxdkcx.css';
import '../../css/n/ng13mcbre.css';
import '../../css/m/mcxk1tb_z.css';
import '../../css/y/y9q-k5v2s.css';
import '../../css/i/i-gwbba5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bw4kxdkcx"/><path class="ng13mcbre"/><path class="mcxk1tb_z"/><path class="y9q-k5v2s"/><path class="i-gwbba5r"/></g>`,
		"fallback": "kubai-line:heater",
	});
}

export default Component;
