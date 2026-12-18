import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bhjkdtlue.css';
import '../../css/g/gzewpmcnl.css';
import '../../css/e/e3auystyz.css';
import '../../css/s/sjwwlibxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bhjkdtlue"/><circle class="gzewpmcnl"/><path class="e3auystyz"/><line x1="12" x2="12" y1="11.5" y2="20.5"/><line x1="9" x2="15" y1="20.5" y2="20.5"/><path class="sjwwlibxy"/></g>`,
		"fallback": "nodo:anemometer",
	});
}

export default Component;
