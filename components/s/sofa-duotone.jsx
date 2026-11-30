import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q0ino3b0w.css';
import '../../css/l/lpq2mibwk.css';
import '../../css/n/n7x616ord.css';
import '../../css/q/qvne5piiw.css';
import '../../css/a/a4m_dnc6y.css';
import '../../css/o/olg2dql5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q0ino3b0w"/><path class="lpq2mibwk"/><path class="n7x616ord"/><path class="lpq2mibwk"/><path class="qvne5piiw"/><path class="a4m_dnc6y"/><path class="olg2dql5w"/></g>`,
		"fallback": "kineticons:sofa-duotone",
	});
}

export default Component;
