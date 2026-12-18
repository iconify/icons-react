import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rpyp4jbri.css';
import '../../css/l/lglinybxv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rpyp4jbri"/><path class="lglinybxv"/></g>`,
		"fallback": "biskit:eye",
	});
}

export default Component;
