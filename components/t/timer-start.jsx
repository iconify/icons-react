import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evd_udn_h.css';
import '../../css/b/bjjj0lbmb.css';
import '../../css/e/em-e8-v9i.css';
import '../../css/g/g8gl8ckaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="evd_udn_h"/><path class="bjjj0lbmb"/><path class="em-e8-v9i"/><path class="g8gl8ckaa"/></g>`,
		"fallback": "biskit:timer-start",
	});
}

export default Component;
