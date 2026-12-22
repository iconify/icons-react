import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xmoxuabau.css';
import '../../css/o/o23szubuk.css';
import '../../css/m/mz51a9b6f.css';
import '../../css/j/jkbtpacfs.css';
import '../../css/s/sszh8o94f.css';
import '../../css/l/lrnmq404b.css';
import '../../css/w/w94c_9bpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xmoxuabau"/><path class="o23szubuk"/><path class="mz51a9b6f"/><path class="jkbtpacfs"/><path class="sszh8o94f"/><path class="lrnmq404b"/><path class="w94c_9bpb"/></g>`,
		"fallback": "matita:tree-deciduous",
	});
}

export default Component;
