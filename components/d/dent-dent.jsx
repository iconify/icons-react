import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/v/v12dggkcl.css';
import '../../css/y/ydusl0bxf.css';
import '../../css/v/vvs29db4y.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="v12dggkcl"/><path class="ydusl0bxf"/><path class="vvs29db4y"/><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:dent-dent",
	});
}

export default Component;
