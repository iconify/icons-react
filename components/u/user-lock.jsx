import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t-3fgoits.css';
import '../../css/d/dquic848h.css';
import '../../css/y/yqy_0abzx.css';
import '../../css/x/xhz5rjb9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t-3fgoits"/><path class="dquic848h"/><path class="yqy_0abzx"/><path class="xhz5rjb9a"/></g>`,
		"fallback": "kubai-line:user-lock",
	});
}

export default Component;
