import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wctkq8bue.css';
import '../../css/v/v_0l44pss.css';
import '../../css/j/jjjb4jbqu.css';
import '../../css/j/j-6s3xb1w.css';
import '../../css/h/h66k29bsn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wctkq8bue"/><path class="v_0l44pss"/><path class="jjjb4jbqu"/><path class="j-6s3xb1w"/><path class="h66k29bsn"/></g>`,
		"fallback": "kubai-line:diagram-flow-horizontal",
	});
}

export default Component;
