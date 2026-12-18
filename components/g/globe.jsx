import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/k/knlrajb4z.css';
import '../../css/r/r_82417xi.css';
import '../../css/h/hzl1jkbeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="knlrajb4z"/><path class="r_82417xi"/><path class="hzl1jkbeq"/></g>`,
		"fallback": "kubai-line:globe",
	});
}

export default Component;
