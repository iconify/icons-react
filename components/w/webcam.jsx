import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b1dk92bgj.css';
import '../../css/b/bb15qcz2p.css';
import '../../css/g/ga96xlbjk.css';
import '../../css/y/ydamyjurx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b1dk92bgj"/><path class="bb15qcz2p"/><path class="ga96xlbjk"/><path class="ydamyjurx"/></g>`,
		"fallback": "biskit:webcam",
	});
}

export default Component;
