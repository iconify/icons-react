import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/l/laifmypui.css';
import '../../css/h/hrgfq43pm.css';
import '../../css/r/rnw71bytw.css';
import '../../css/h/hesib5wnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="laifmypui"/><path class="hrgfq43pm"/><path class="rnw71bytw"/><path class="hesib5wnl"/></g>`,
		"fallback": "kubai-line:chart-bar-horizontal",
	});
}

export default Component;
