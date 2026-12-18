import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/da6ycbc_m.css';
import '../../css/k/kv-qf69_a.css';
import '../../css/p/pfwztuqce.css';
import '../../css/l/lwfmkc9nf.css';
import '../../css/g/gqqwt7bzu.css';
import '../../css/j/jaozon2px.css';
import '../../css/f/fsrnfcc9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="da6ycbc_m"/><line x1="10.73" x2="12.32" y1="16.03" y2="14.44"/><line x1="14.44" x2="16.03" y1="12.32" y2="10.73"/><circle class="kv-qf69_a"/><circle class="pfwztuqce"/><circle class="lwfmkc9nf"/><circle class="gqqwt7bzu"/><circle class="jaozon2px"/><circle class="fsrnfcc9a"/></g>`,
		"fallback": "nodo:grid-snap",
	});
}

export default Component;
