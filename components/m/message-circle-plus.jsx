import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/r/r07lhobym.css';
import '../../css/o/o-ophub0w.css';
import '../../css/q/qchorf_nt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="r07lhobym"/><path class="o-ophub0w"/><path class="qchorf_nt"/></g>`,
		"fallback": "matita:message-circle-plus",
	});
}

export default Component;
