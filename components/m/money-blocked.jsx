import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/ml-xu4zns.css';
import '../../css/h/hgcn8iygo.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/z/zy4ckpb6c.css';
import '../../css/s/smrqubc4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ml-xu4zns"/><path class="hgcn8iygo"/><path class="h7wqe9wcf"/><path class="zy4ckpb6c"/><path class="smrqubc4e"/></g>`,
		"fallback": "biskit:money-blocked",
	});
}

export default Component;
