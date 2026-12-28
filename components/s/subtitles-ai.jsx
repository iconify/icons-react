import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mget3u_om.css';
import '../../css/h/hrlkjybrs.css';
import '../../css/g/gk7cupbuv.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mget3u_om"/><path class="hrlkjybrs"/><path class="gk7cupbuv"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:subtitles-ai",
	});
}

export default Component;
