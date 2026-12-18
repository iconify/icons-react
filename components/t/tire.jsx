import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/q/q1m15dbht.css';
import '../../css/p/peiq2hfxm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="q1m15dbht"/><circle class="peiq2hfxm"/><line x1="18.7" x2="20.31" y1="9.23" y2="8.56"/><line x1="18.7" x2="20.31" y1="14.77" y2="15.44"/><line x1="14.77" x2="15.44" y1="18.7" y2="20.31"/><line x1="9.23" x2="8.56" y1="18.7" y2="20.31"/><line x1="5.3" x2="3.69" y1="14.77" y2="15.44"/><line x1="5.3" x2="3.69" y1="9.23" y2="8.56"/><line x1="9.23" x2="8.56" y1="5.3" y2="3.69"/><line x1="14.77" x2="15.44" y1="5.3" y2="3.69"/></g>`,
		"fallback": "nodo:tire",
	});
}

export default Component;
