import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8rvaabnv.css';
import '../../css/n/nctionbyi.css';
import '../../css/w/wazva1fts.css';
import '../../css/i/io1x7ub5e.css';
import '../../css/h/hpbn1vbyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y8rvaabnv"/><path class="nctionbyi"/><path class="wazva1fts"/><path class="io1x7ub5e"/><path class="hpbn1vbyk"/></g>`,
		"fallback": "biskit:wallet-minimal-add",
	});
}

export default Component;
