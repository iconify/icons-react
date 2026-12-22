import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t_wkh0-ai.css';
import '../../css/x/xat1fachx.css';
import '../../css/f/fbo115bum.css';
import '../../css/o/ood7wvzsz.css';
import '../../css/s/s3vaj9bkc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t_wkh0-ai"/><path class="xat1fachx"/><path class="fbo115bum"/><path class="ood7wvzsz"/><path class="s3vaj9bkc"/></g>`,
		"fallback": "matita:satellite-dish",
	});
}

export default Component;
