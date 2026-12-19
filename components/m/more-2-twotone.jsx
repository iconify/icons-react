import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8lm1_god.css';
import '../../css/p/pnh2m4gpx.css';
import '../../css/s/sw4v-vbpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e8lm1_god"/><path class="pnh2m4gpx"/><path class="sw4v-vbpa"/></g>`,
		"fallback": "fmicon:more-2-twotone",
	});
}

export default Component;
