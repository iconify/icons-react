import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n59e5l-ml.css';
import '../../css/x/xeklky4sv.css';
import '../../css/o/onx9lebhf.css';
import '../../css/q/q3ql0fk_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="4.75"/><path class="n59e5l-ml"/><rect class="xeklky4sv"/><path class="onx9lebhf"/><line x1="9" x2="15" y1="16.25" y2="16.25"/><line x1="12" x2="12" y1="18.5" y2="19.75"/><path class="q3ql0fk_x"/></g>`,
		"fallback": "nodo:spark-plug",
	});
}

export default Component;
