import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xahfzpgzf.css';
import '../../css/m/m3fa9qbbh.css';
import '../../css/q/q_jmzdb8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xahfzpgzf"/><path class="m3fa9qbbh"/><path class="q_jmzdb8a"/></g>`,
		"fallback": "kubai-line:gem-emerald",
	});
}

export default Component;
