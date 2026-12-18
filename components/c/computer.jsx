import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/he6s3ybvb.css';
import '../../css/d/dqjao-d-s.css';
import '../../css/q/q8rldjrzw.css';
import '../../css/g/gu6k0o97j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="he6s3ybvb"/><path class="dqjao-d-s"/><path class="q8rldjrzw"/><path class="gu6k0o97j"/></g>`,
		"fallback": "kubai-line:computer",
	});
}

export default Component;
